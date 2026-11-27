"""Between link checker: finds every web address in the app's source and data, then tests each one.

Run:  python3 tools/check_links.py            (app links only: guides, resources, sources, Data sources page)
      python3 tools/check_links.py --data     (also the ~1,000 organization websites inside the City map data)
      python3 tools/check_links.py --list     (just list the links, no network)
Writes link-report.md and exits with code 1 if any link is broken, so a scheduled GitHub Action can flag it.
Some government sites block automated checkers; "blocked (403/429)" results need a quick manual look, not a fix.
"""
import json, glob, re, sys, time, urllib.request, urllib.error, concurrent.futures as cf
ROOT = __file__.rsplit("/tools/", 1)[0]
SKIP = ("http://www.w3.org/2000/svg", "tile.openstreetmap.org/{", "fonts.googleapis.com", "fonts.gstatic.com", "${")
def collect(include_data):
    urls = {}
    for f in ["src/content.js", "src/app.js", "src/i18n.js", "src/resume.js", "src/map.js", "data/sources.json"]:
        for u in re.findall(r"https?://[^\s\"'`<>\\]+", open(f"{ROOT}/{f}", encoding="utf-8").read()):
            u = u.rstrip(".,;)")
            if not any(s in u for s in SKIP): urls.setdefault(u, set()).add(f)
    if include_data:
        for f in glob.glob(f"{ROOT}/data/layers/*.json"):
            for r in json.load(open(f, encoding="utf-8")):
                if r.get("url"): urls.setdefault(r["url"], set()).add(f.rsplit("/", 1)[-1])
    return urls
def check(u):
    hdr = {"User-Agent": "Mozilla/5.0 (Between link checker; +https://github.com)", "Accept": "text/html,*/*"}
    for method in ("HEAD", "GET"):
        try:
            req = urllib.request.Request(u, headers=hdr, method=method)
            with urllib.request.urlopen(req, timeout=20) as r:
                final = r.geturl()
                return ("ok" if final.rstrip("/") == u.rstrip("/") else "redirected", r.status, final)
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405, 400, 404, 429, 500, 501): continue
            kind = "blocked" if e.code in (401, 403, 429) else "broken"
            return (kind, e.code, "")
        except Exception as e:
            if method == "HEAD": continue
            return ("broken", 0, type(e).__name__)
    return ("broken", 0, "")
def main():
    urls = collect("--data" in sys.argv)
    if "--list" in sys.argv:
        print("\n".join(sorted(urls))); print(len(urls), "links"); return
    res = {}
    with cf.ThreadPoolExecutor(8) as ex:
        for u, r in zip(urls, ex.map(check, urls)): res[u] = r
    order = {"broken": 0, "blocked": 1, "redirected": 2, "ok": 3}
    lines = [f"# Between link report ({time.strftime('%Y-%m-%d')})", "", f"{len(res)} links checked.", ""]
    for kind in ("broken", "blocked", "redirected"):
        items = [(u, r) for u, r in res.items() if r[0] == kind]
        lines += [f"## {kind.title()} ({len(items)})", ""] + [f"- {u} — {r[1] or r[2]}{' → ' + r[2] if kind == 'redirected' else ''} (in {', '.join(sorted(urls[u]))})" for u, r in sorted(items)] + [""]
    lines += [f"Working: {sum(1 for r in res.values() if r[0] == 'ok')}"]
    open(f"{ROOT}/link-report.md", "w", encoding="utf-8").write("\n".join(lines))
    print("\n".join(lines[:60]))
    sys.exit(1 if any(r[0] == "broken" for r in res.values()) else 0)
if __name__ == "__main__": main()
