"""Between link checker: finds every web address in the app's source and data, tests each one, and
sorts the results into groups you can act on.

Run:  python3 tools/check_links.py              app links only (guides, resources, benefits, Data sources page)
      python3 tools/check_links.py --data       also the organization websites inside the City map data
      python3 tools/check_links.py --list       just list the links (no internet needed)
      python3 tools/check_links.py --only tpl.ca      check only links containing this text
Options: --workers N (default 8), --timeout S (default 20), --retries N (default 3)

Writes link-report.md (for people) and link-report.json (for tools) and exits with code 1 only when at
least one link is confirmed BROKEN, so the monthly GitHub Action turns red only when something needs fixing.

Groups in the report:
  Broken      - the page is gone (404/410, the site says "not found", or the domain no longer exists). Fix these.
  Manual check- the checker could not decide (security-certificate problem, redirect loop, unusual answer).
                Open the link in a normal browser.
  Temporary   - the site was down or overloaded on every try (timeouts, 5xx errors, dropped connections).
                Check again later; fix only if it keeps happening.
  Restricted  - the site blocks automated checkers (401/403/406/429). Open it in a browser to confirm.
  Redirected  - works, but now lands on a different address. Optional: update the link to the final address.
  Not a web address - something in the data that is not a link (for example an email address).
"""
import concurrent.futures as cf
import glob
import http.client
import http.cookiejar
import json
import re
import socket
import ssl
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = __file__.rsplit("/tools/", 1)[0]
SOURCE_FILES = ["src/content.js", "src/app.js", "src/i18n.js", "src/resume.js", "src/map.js", "data/sources.json"]
SKIP = ("http://www.w3.org/2000/svg", "tile.openstreetmap.org/{", "fonts.googleapis.com", "fonts.gstatic.com", "${")
URL_RE = re.compile(r"https?://[^\s\"'`<>\\]+")
HEADERS = {
    # A normal browser identity: several sites answer 406/403 to unknown clients even though people can open them.
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 (Between link checker)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf;q=0.8,*/*;q=0.7",
    "Accept-Language": "en-CA,en;q=0.9,fr-CA;q=0.6",
}
SOFT_404 = re.compile(r"(page (was )?not found|404 not found|^404\b|error 404|page you requested (no longer exists|could not be found)|page (does not|doesn.t) exist|no longer exists)", re.I)
BROKEN_CODES = {404, 410}
RESTRICTED_CODES = {401, 403, 406, 429, 451, 999}
GROUPS = ["broken", "manual", "temporary", "restricted", "redirected", "invalid", "ok"]
TITLES = {
    "broken": "Broken - fix these",
    "manual": "Needs a manual check",
    "temporary": "Temporary problems - check again later",
    "restricted": "Restricted - the site blocks automated checks",
    "redirected": "Redirected - working, lands on a different address",
    "invalid": "Not a web address",
}
ADVICE = {
    "broken": "The page is gone or the domain no longer exists. Find the new official page (search the organization's own site) and update the link, or remove it if the service ended. Never guess an address.",
    "manual": "The checker could not decide. Open each link in a normal browser. If it works there, no change is needed.",
    "temporary": "The site did not answer properly on any of the tries. This is usually an outage. Only act if the same link appears here again next month.",
    "restricted": "These sites refuse automated checkers but usually work for people. Open them in a browser; no change is needed if they load.",
    "redirected": "These links work. Updating them to the final address is optional, but do it if the final page looks different from what the link describes.",
    "invalid": "These are not links (for example an email address typed into a website field). Fix them in data/link-corrections.json or the source.",
}


# ---------------------------------------------------------------- collecting links
def collect(include_data):
    """Return {url: set(where it is used)}."""
    urls = {}
    for f in SOURCE_FILES:
        try:
            text = open(f"{ROOT}/{f}", encoding="utf-8").read()
        except FileNotFoundError:
            continue
        for u in URL_RE.findall(text):
            u = u.rstrip(".,;)")
            if not any(s in u for s in SKIP):
                urls.setdefault(u, set()).add(f)
    if include_data:
        for f in sorted(glob.glob(f"{ROOT}/data/layers/*.json")):
            name = f.rsplit("/", 1)[-1]
            for r in json.load(open(f, encoding="utf-8")):
                if r.get("url"):  # hidden websites (url = null) are not checked; see data/link-corrections.json
                    urls.setdefault(r["url"], set()).add(f"{name} ({r.get('id', '?')})")
    return urls


# ---------------------------------------------------------------- URL hygiene
def problem_with(u):
    """Return a reason if this is not a usable web address, else None."""
    try:
        parts = urllib.parse.urlsplit(u)
    except ValueError:
        return "cannot be read as a web address"
    if parts.scheme not in ("http", "https") or not parts.hostname:
        return "missing http(s):// or a site name"
    if "@" in parts.netloc:
        return "looks like an email address, not a web address"
    if " " in u:
        return "contains a space"
    return None


def encode(u):
    """Make a URL safe to send: non-ASCII letters in the path or query are percent-encoded and
    international domain names are converted, so a dash like '–' no longer crashes the checker."""
    p = urllib.parse.urlsplit(u)
    host = p.hostname.encode("idna").decode("ascii") if p.hostname else ""
    netloc = host + (f":{p.port}" if p.port else "")
    path = urllib.parse.quote(p.path, safe="/%:@!$&'()*+,;=-._~")
    query = urllib.parse.quote(p.query, safe="=&%:@!$'()*+,;/?-._~")
    return urllib.parse.urlunsplit((p.scheme, netloc, path, query, ""))


def same_place(a, b):
    """True when two URLs are the same page apart from http->https, a 'www.', a trailing slash or a #fragment."""
    def key(x):
        p = urllib.parse.urlsplit(x)
        host = (p.hostname or "").lower()
        host = host[4:] if host.startswith("www.") else host
        return (host, urllib.parse.unquote(p.path).rstrip("/").lower(), p.query)
    return key(a) == key(b)


# ---------------------------------------------------------------- checking one link
class _Limited(urllib.request.HTTPRedirectHandler):
    max_redirections = 10  # follows 301, 302, 303, 307 and 308


def _opener():
    jar = http.cookiejar.CookieJar()  # some sites (e.g. store locators) redirect to themselves until a cookie is set
    return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar), _Limited())


def _title(body):
    m = re.search(rb"<title[^>]*>(.*?)</title>", body, re.I | re.S)
    return re.sub(r"\s+", " ", m.group(1).decode("utf-8", "replace")).strip()[:120] if m else ""


def attempt(u, timeout):
    """One try. Returns (group, code, final_url, note)."""
    req = urllib.request.Request(encode(u), headers=HEADERS, method="GET")
    try:
        with _opener().open(req, timeout=timeout) as r:
            final, code = r.geturl(), r.status
            body = r.read(65536) if "html" in (r.headers.get("Content-Type") or "") else b""
    except urllib.error.HTTPError as e:
        if e.code in BROKEN_CODES:
            return ("broken", e.code, "", f"HTTP {e.code}")
        if e.code in RESTRICTED_CODES:
            return ("restricted", e.code, "", f"HTTP {e.code}")
        if e.code >= 500:
            return ("temporary", e.code, "", f"HTTP {e.code}")
        if 300 <= e.code < 400:
            return ("manual", e.code, "", f"HTTP {e.code}: redirect loop or too many redirects")
        return ("manual", e.code, "", f"HTTP {e.code}")
    except urllib.error.URLError as e:
        reason = e.reason
        if isinstance(reason, socket.gaierror):
            return ("dns", 0, "", "the site name could not be found (DNS)")
        if isinstance(reason, ssl.SSLCertVerificationError) or "CERTIFICATE" in str(reason).upper():
            return ("manual", 0, "", f"security certificate problem: {str(reason)[:120]}")
        if isinstance(reason, (socket.timeout, TimeoutError)):
            return ("temporary", 0, "", "timed out")
        if isinstance(reason, ConnectionRefusedError):
            return ("temporary", 0, "", "connection refused")
        return ("temporary", 0, "", f"{type(reason).__name__}: {str(reason)[:120]}")
    except (socket.timeout, TimeoutError):
        return ("temporary", 0, "", "timed out")
    except (http.client.RemoteDisconnected, ConnectionResetError, http.client.IncompleteRead, http.client.BadStatusLine) as e:
        return ("temporary", 0, "", f"{type(e).__name__}: the site dropped the connection")
    except (UnicodeError, ValueError) as e:
        return ("manual", 0, "", f"checker could not send this address ({type(e).__name__})")
    except Exception as e:  # anything unexpected is reported, never hidden
        return ("manual", 0, "", f"{type(e).__name__}: {str(e)[:120]}")
    title = _title(body)
    if body and SOFT_404.search(title):
        return ("broken", code, final, f'page says "{title}"')
    if not same_place(u, final):
        return ("redirected", code, final, "")
    return ("ok", code, final, "")


_host_locks = {}
_host_guard = threading.Lock()


def _host_slot(u):
    host = urllib.parse.urlsplit(u).hostname or ""
    with _host_guard:
        return _host_locks.setdefault(host, threading.Semaphore(2))  # at most 2 requests at a time per site


def check(u, timeout=20, retries=3, pause=(3, 8, 15)):
    """Check one URL with retries for temporary problems. Returns a result dict."""
    reason = problem_with(u)
    if reason:
        return {"group": "invalid", "code": 0, "final": "", "note": reason, "tries": 0}
    tries, dns_fails = 0, 0
    with _host_slot(u):
        while True:
            tries += 1
            group, code, final, note = attempt(u, timeout)
            if group == "dns":
                dns_fails += 1
                if dns_fails >= 2:
                    return {"group": "broken", "code": 0, "final": "", "note": note + " on 2 tries", "tries": tries}
            elif group != "temporary" and not (group == "restricted" and code == 429):
                return {"group": group, "code": code, "final": final, "note": note, "tries": tries}
            if tries >= max(1, retries):
                g = "broken" if group == "dns" else group  # temporary stays temporary; repeated 429 stays restricted
                return {"group": g, "code": code, "final": final, "note": f"{note} (on all {tries} tries)", "tries": tries}
            time.sleep(pause[min(tries - 1, len(pause) - 1)])


# ---------------------------------------------------------------- report
def write_report(res, urls, path_md, path_json, started):
    counts = {g: sum(1 for r in res.values() if r["group"] == g) for g in GROUPS}
    when = time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())
    lines = [f"# Between link report ({when})", "",
             f"{len(res)} links checked in {int(time.time() - started)} seconds.", "",
             "| Result | Links |", "|---|---|"]
    for g in GROUPS:
        lines.append(f"| {TITLES.get(g, 'Working')} | {counts[g]} |")
    lines += ["", "The check fails (red X) only when there is at least one link under Broken." if counts["broken"] else "No broken links: the check passes.", ""]
    for g in GROUPS[:-1]:
        items = sorted((u, r) for u, r in res.items() if r["group"] == g)
        lines += [f"## {TITLES[g]} ({len(items)})", "", ADVICE[g], ""]
        for u, r in items:
            where = ", ".join(sorted(urls[u])[:4]) + (f" and {len(urls[u]) - 4} more" if len(urls[u]) > 4 else "")
            detail = r["note"] or (f"HTTP {r['code']}" if r["code"] else "")
            to = f" -> {r['final']}" if g == "redirected" and r["final"] else ""
            lines.append(f"- {u}{to}" + (f" ({detail})" if detail else "") + f" - used in {where}")
        lines.append("")
    open(path_md, "w", encoding="utf-8").write("\n".join(lines))
    json.dump({"checked": when, "counts": counts,
               "results": {u: dict(r, usedIn=sorted(urls[u])) for u, r in sorted(res.items())}},
              open(path_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return counts, lines


def _arg(name, default, cast):
    if name in sys.argv:
        return cast(sys.argv[sys.argv.index(name) + 1])
    return default


def main():
    urls = collect("--data" in sys.argv)
    only = _arg("--only", None, str)
    if only:
        urls = {u: w for u, w in urls.items() if only in u}
    if "--list" in sys.argv:
        print("\n".join(sorted(urls)))
        print(len(urls), "links")
        return 0
    workers, timeout, retries = _arg("--workers", 8, int), _arg("--timeout", 20, float), _arg("--retries", 3, int)
    started, res = time.time(), {}
    with cf.ThreadPoolExecutor(workers) as ex:
        futs = {ex.submit(check, u, timeout, retries): u for u in urls}
        for f in cf.as_completed(futs):
            res[futs[f]] = f.result()
    counts, lines = write_report(res, urls, f"{ROOT}/link-report.md", f"{ROOT}/link-report.json", started)
    print("\n".join(lines[:200]))
    return 1 if counts["broken"] else 0


if __name__ == "__main__":
    sys.exit(main())
