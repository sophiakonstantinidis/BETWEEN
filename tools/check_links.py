"""Between link checker: finds every web address in the app's source and data, tests each one, and
sorts the results into groups you can act on.

Run:  python3 tools/check_links.py              app links only (guides, resources, benefits, Data sources page)
      python3 tools/check_links.py --data       also the organization websites inside the City map data
      python3 tools/check_links.py --list       just list the links (no internet needed)
      python3 tools/check_links.py --only tpl.ca      check only links containing this text
Options: --workers N (default 16)      requests in flight at once, in total
         --per-site N (default 4)      requests in flight at once to the same website
         --timeout S (default 12)      seconds to wait for a website to answer
         --retries N (default 2)       tries per link for temporary problems (1 = no retry)
         --max-minutes M (default 30)  time budget; links not reached in time are listed as "Not checked"

Speed and safety: links are spread across websites so one slow site cannot hold up the rest; a retry
waits in line instead of blocking a worker; a site that stops answering is still tested link by link,
but with a shorter wait and no retries. Progress is printed every 20 seconds, and link-report.md /
link-report.json are saved every minute, at the end, and if the run is stopped, so a partial report is
always available.

Exit code 1 only when at least one link is confirmed BROKEN, so the monthly GitHub Action turns red only
when something needs fixing. If the time budget runs out, the report says so and lists every link that
was not checked (and the GitHub run shows a warning).

Groups in the report:
  Broken      - the page is gone (404/410, the site says "not found", or the domain no longer exists). Fix these.
  Manual check- the checker could not decide (security-certificate problem, redirect loop, unusual answer).
                Open the link in a normal browser.
  Temporary   - the site was down or overloaded on every try (timeouts, 5xx errors, dropped connections).
                Check again later; fix only if it keeps happening.
  Restricted  - the site blocks automated checkers (401/403/406/429). Open it in a browser to confirm.
  Redirected  - works, but now lands on a different address. Optional: update the link to the final address.
  Not a web address - something in the data that is not a link (for example an email address).
  Not checked - the time budget ran out before this link was reached (run again to check it).
"""

import collections
import glob
import http.client
import http.cookiejar
import json
import os
import re
import signal
import socket
import ssl
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = __file__.rsplit("/tools/", 1)[0]
SOURCE_FILES = [
    "src/content.js",
    "src/app.js",
    "src/understand.js",
    "src/i18n.js",
    "src/resume.js",
    "src/map.js",
    "data/sources.json",
    "tools/sources/verified/emergency.json",
    "tools/sources/verified/serviceontario.json",
    "tools/sources/verified/servicecanada.json",
    "tools/sources/verified/contacts.json",
    "src/verify.js",
]
SKIP = ("http://www.w3.org/2000/svg", "tile.openstreetmap.org/{", "fonts.googleapis.com", "fonts.gstatic.com", "${")
URL_RE = re.compile(r"https?://[^\s\"'`<>\\]+")
HEADERS = {
    # A normal browser identity: several sites answer 406/403 to unknown clients even though people can open them.
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 (Between link checker)",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf;q=0.8,*/*;q=0.7",
    "Accept-Language": "en-CA,en;q=0.9,fr-CA;q=0.6",
}
SOFT_404 = re.compile(
    r"(page (was )?not found|404 not found|^404\b|error 404|page you requested (no longer exists|could not be found)|page (does not|doesn.t) exist|no longer exists)",
    re.I,
)
BROKEN_CODES = {404, 410}
RESTRICTED_CODES = {401, 403, 406, 429, 451, 999}
GROUPS = ["broken", "manual", "temporary", "restricted", "redirected", "invalid", "unchecked", "ok"]
TITLES = {
    "broken": "Broken - fix these",
    "manual": "Needs a manual check",
    "temporary": "Temporary problems - check again later",
    "restricted": "Restricted - the site blocks automated checks",
    "redirected": "Redirected - working, lands on a different address",
    "invalid": "Not a web address",
    "unchecked": "Not checked - the run ended before these links",
}
ADVICE = {
    "broken": "The page is gone or the domain no longer exists. Find the new official page (search the organization's own site) and update the link, or remove it if the service ended. Never guess an address.",
    "manual": "The checker could not decide. Open each link in a normal browser. If it works there, no change is needed.",
    "temporary": "The site did not answer properly on any of the tries. This is usually an outage. Only act if the same link appears here again next month.",
    "restricted": "These sites refuse automated checkers but usually work for people. Open them in a browser; no change is needed if they load.",
    "redirected": "These links work. Updating them to the final address is optional, but do it if the final page looks different from what the link describes.",
    "unchecked": "The run reached its time limit (or was stopped) before these links. They are NOT known to be working or broken. Run the check again (Actions tab > Monthly link check > Run workflow); if the same websites keep running out of time, tell Claude which ones.",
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
    except (
        http.client.RemoteDisconnected,
        ConnectionResetError,
        http.client.IncompleteRead,
        http.client.BadStatusLine,
    ) as e:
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


def check(u, timeout=12, retries=2, pause=(2, 5, 10)):
    """Check one URL on its own, with retries for temporary problems (used by tests and --only runs)."""
    reason = problem_with(u)
    if reason:
        return {"group": "invalid", "code": 0, "final": "", "note": reason, "tries": 0}
    tries, dns_fails = 0, 0
    while True:
        tries += 1
        group, code, final, note = attempt(u, timeout)
        r = _settle(group, code, final, note, tries, retries, dns_fails + (group == "dns"))
        if r:
            return r
        dns_fails += group == "dns"
        time.sleep(pause[min(tries - 1, len(pause) - 1)])


def _settle(group, code, final, note, tries, retries, dns_fails):
    """Turn one attempt into a final result, or return None if the link should be tried again."""
    if group == "dns":
        if dns_fails >= 2 or tries >= max(2, retries):
            return {"group": "broken", "code": 0, "final": "", "note": f"{note} on {tries} tries", "tries": tries}
        return None
    retryable = group == "temporary" or (group == "restricted" and code == 429)
    if not retryable:
        return {"group": group, "code": code, "final": final, "note": note, "tries": tries}
    if tries >= max(1, retries):
        return {
            "group": group,
            "code": code,
            "final": final,
            "note": f"{note} (on all {tries} tries)" if tries > 1 else note,
            "tries": tries,
        }
    return None


class Run:
    """Checks many links quickly and politely.

    - Work is handed out site by site in rotation, so 750 toronto.ca links cannot block the other 230 sites.
    - At most `per_site` requests go to one website at a time; at most `workers` in total.
    - A link that needs a retry goes back in line with a short delay; no worker sits waiting.
    - A website that times out or refuses 4 links in a row with no success in between is marked "not
      responding": its remaining links are still each tested once, with a shorter wait and no retries.
    - After `max_minutes`, unstarted links are reported as "Not checked" (never as working or broken).
    """

    SLOW_AFTER = 4

    def __init__(
        self,
        urls,
        workers=16,
        per_site=4,
        timeout=12,
        retries=2,
        max_minutes=30,
        report=None,
        log=print,
        pause=(2, 5),
        progress_every=20,
        save_every=60,
    ):
        self.urls, self.workers, self.per_site = urls, workers, per_site
        self.timeout, self.retries, self.pause = timeout, retries, pause
        self.deadline = time.time() + max_minutes * 60
        self.report, self.log = report, log
        self.progress_every, self.save_every = progress_every, save_every
        self.res, self.lock = {}, threading.Condition()
        self.queues = collections.OrderedDict()  # host -> deque of (url, tries, dns_fails, not_before)
        for u in sorted(urls):
            reason = problem_with(u)
            if reason:
                self.res[u] = {"group": "invalid", "code": 0, "final": "", "note": reason, "tries": 0}
                continue
            host = (urllib.parse.urlsplit(u).hostname or "").lower()
            self.queues.setdefault(host, collections.deque()).append((u, 0, 0, 0.0))
        self.inflight = collections.Counter()
        self.streak = collections.Counter()  # consecutive no-answer failures per host
        self.slow_hosts = set()
        self.pending = sum(len(q) for q in self.queues.values())
        self.started = time.time()
        self.stopped = False
        self.timed_out = False

    # -- scheduling
    def _next(self):
        """Pick the next link from the next website in rotation that has room. Caller holds the lock."""
        now = time.time()
        soonest = None
        for host in list(self.queues):
            q = self.queues[host]
            if not q:
                del self.queues[host]
                continue
            if self.inflight[host] >= self.per_site:
                continue
            u, tries, dns, not_before = q[0]
            if not_before > now:
                soonest = not_before if soonest is None else min(soonest, not_before)
                continue
            q.popleft()
            self.queues.move_to_end(host)  # rotate: this site goes to the back of the line
            self.inflight[host] += 1
            return host, u, tries, dns
        return soonest

    def _worker(self):
        while True:
            with self.lock:
                while True:
                    if self.stopped or (not self.queues and not any(self.inflight.values())):
                        return
                    if time.time() >= self.deadline:
                        self.timed_out = True
                        return
                    job = self._next()
                    if isinstance(job, tuple):
                        break
                    wait = 1.0 if job is None else max(0.05, min(1.0, job - time.time()))
                    self.lock.wait(wait)
            host, u, tries, dns = job
            slow = host in self.slow_hosts
            group, code, final, note = attempt(u, min(self.timeout, 6) if slow else self.timeout)
            tries += 1
            dns += group == "dns"
            with self.lock:
                self.inflight[host] -= 1
                no_answer = group == "temporary" and code == 0
                if no_answer:
                    self.streak[host] += 1
                    if self.streak[host] >= self.SLOW_AFTER and host not in self.slow_hosts:
                        self.slow_hosts.add(host)
                        self.log(
                            f"  note: {host} stopped answering ({self.streak[host]} links in a row); its other links are tested once each with a shorter wait"
                        )
                elif group not in ("dns",):
                    self.streak[host] = 0
                    self.slow_hosts.discard(host)
                r = _settle(group, code, final, note, tries, 1 if slow else self.retries, dns)
                if r is None:
                    delay = self.pause[min(tries - 1, len(self.pause) - 1)]
                    self.queues.setdefault(host, collections.deque()).append((u, tries, dns, time.time() + delay))
                else:
                    if slow and group == "temporary":
                        r["note"] += " - site was not responding to the checker"
                    self.res[u] = r
                    self.pending -= 1
                self.lock.notify_all()

    # -- reporting
    def snapshot(self):
        """Results so far, with every unfinished link marked 'unchecked'."""
        with self.lock:
            out = dict(self.res)
            left = [x[0] for q in self.queues.values() for x in q]
        for u in self.urls:
            if u not in out:
                note = (
                    "time budget ran out before this link"
                    if self.timed_out
                    else "run stopped before this link was finished"
                )
                out[u] = {"group": "unchecked", "code": 0, "final": "", "note": note, "tries": 0}
        return out, left

    def save(self, final=False):
        if self.report:
            res, _ = self.snapshot()
            return self.report(res, final)

    def progress(self):
        with self.lock:
            done = len(self.res)
            c = collections.Counter(r["group"] for r in self.res.values())
            busy = sum(self.inflight.values())
        total = len(self.urls)
        el = time.time() - self.started
        eta = (el / done * (total - done)) if done else 0
        self.log(
            f"[{int(el // 60):02d}:{int(el % 60):02d}] {done}/{total} checked"
            f" | broken {c['broken']}, manual {c['manual']}, temporary {c['temporary']}, restricted {c['restricted']}, redirected {c['redirected']}"
            f" | {busy} in progress | about {int(eta // 60)} min left"
            + (f" | slow sites: {', '.join(sorted(self.slow_hosts))}" if self.slow_hosts else "")
        )

    def go(self):
        threads = [threading.Thread(target=self._worker, daemon=True) for _ in range(self.workers)]
        for t in threads:
            t.start()
        last_p = last_s = time.time()
        while any(t.is_alive() for t in threads):
            for t in threads:
                t.join(0.5)
            now = time.time()
            if now - last_p >= self.progress_every:
                self.progress()
                last_p = now
            if now - last_s >= self.save_every:
                self.save()
                last_s = now
            if self.stopped:
                break
            if now >= self.deadline + self.timeout + 15:  # requests already in progress get a short grace period
                break
        self.progress()
        res, _ = self.snapshot()
        return res


# ---------------------------------------------------------------- report
def write_report(res, urls, path_md, path_json, started, note=""):
    counts = {g: sum(1 for r in res.values() if r["group"] == g) for g in GROUPS}
    when = time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())
    lines = [f"# Between link report ({when})", ""]
    if note:
        lines += [f"**{note}**", ""]
    lines += [
        f"{len(res)} links, {len(res) - counts['unchecked']} checked in {int(time.time() - started)} seconds.",
        "",
        "| Result | Links |",
        "|---|---|",
    ]
    for g in GROUPS:
        lines.append(f"| {TITLES.get(g, 'Working')} | {counts[g]} |")
    lines += [
        "",
        "The check fails (red X) only when there is at least one link under Broken."
        if counts["broken"]
        else "No broken links found: the check passes.",
        "",
    ]
    for g in GROUPS[:-1]:
        items = sorted((u, r) for u, r in res.items() if r["group"] == g)
        if g == "unchecked" and not items:
            continue
        lines += [f"## {TITLES[g]} ({len(items)})", "", ADVICE[g], ""]
        for u, r in items:
            where = ", ".join(sorted(urls[u])[:4]) + (f" and {len(urls[u]) - 4} more" if len(urls[u]) > 4 else "")
            detail = r["note"] or (f"HTTP {r['code']}" if r["code"] else "")
            to = f" -> {r['final']}" if g == "redirected" and r["final"] else ""
            lines.append(f"- {u}{to}" + (f" ({detail})" if detail else "") + f" - used in {where}")
        lines.append("")
    tmp_md, tmp_json = path_md + ".tmp", path_json + ".tmp"
    open(tmp_md, "w", encoding="utf-8").write("\n".join(lines))
    json.dump(
        {
            "checked": when,
            "complete": counts["unchecked"] == 0,
            "note": note,
            "counts": counts,
            "results": {u: dict(r, usedIn=sorted(urls[u])) for u, r in sorted(res.items())},
        },
        open(tmp_json, "w", encoding="utf-8"),
        ensure_ascii=False,
        indent=1,
    )
    os.replace(tmp_md, path_md)  # never leave a half-written report behind
    os.replace(tmp_json, path_json)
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
    say = lambda m: print(m, flush=True)
    md, js = f"{ROOT}/link-report.md", f"{ROOT}/link-report.json"
    started = time.time()
    holder = {}

    def report(res, final):
        r = holder["run"]
        note = ""
        if r.timed_out:
            note = f"Incomplete: the {r_minutes:g}-minute time budget ran out. Links not reached are listed under 'Not checked'."
        elif r.stopped:
            note = (
                "Incomplete: the run was stopped before it finished. Links not reached are listed under 'Not checked'."
            )
        elif not final:
            note = "In progress: this is a partial report saved while the check was still running."
        return write_report(res, urls, md, js, started, note)

    r_minutes = _arg("--max-minutes", 30, float)
    run = Run(
        urls,
        workers=_arg("--workers", 16, int),
        per_site=_arg("--per-site", 4, int),
        timeout=_arg("--timeout", 12, float),
        retries=_arg("--retries", 2, int),
        max_minutes=r_minutes,
        report=report,
        log=say,
    )
    holder["run"] = run

    def on_stop(sig, frame):  # GitHub sends this when a run is cancelled or hits its job time limit
        say(f"Received signal {sig}: saving a partial report and stopping.")
        run.stopped = True
        run.save(final=True)
        sys.exit(1)

    for s in (signal.SIGTERM, signal.SIGINT):
        signal.signal(s, on_stop)

    hosts = len({(urllib.parse.urlsplit(u).hostname or "") for u in urls})
    say(
        f"Checking {len(urls)} links on {hosts} websites ({run.workers} at a time, at most {run.per_site} per website, "
        f"{run.timeout:g}s wait, {run.retries} tries, {r_minutes:g}-minute budget)"
    )
    res = run.go()
    counts, lines = report(res, True)
    print("\n".join(lines[:40]), flush=True)
    if counts["unchecked"]:
        print(
            f"::warning title=Link check incomplete::{counts['unchecked']} links were not checked because the time budget ran out. See link-report.md.",
            flush=True,
        )
    if counts["broken"]:
        print(
            f"::error title=Broken links::{counts['broken']} broken link(s). See link-report.md in the link-report artifact.",
            flush=True,
        )
    return 1 if counts["broken"] else 0


if __name__ == "__main__":
    sys.exit(main())
