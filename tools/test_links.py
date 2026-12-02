"""Offline tests for the link checker and the City-data link corrections. No internet needed.

Run:  python3 -I tools/test_links.py

A small local web server imitates the problems GitHub's monthly check reported (404, 307 loops,
406, 503, dropped connections, a dash in an address, an email in a website field) and the tests
confirm each one lands in the right group of the report.
"""
import http.server
import json
import os
import shutil
import sys
import tempfile
import threading
import time
import unittest
import warnings

warnings.simplefilter("ignore", ResourceWarning)

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check_links as cl  # noqa: E402

STATE = {"flaky": 0}


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body=b"", headers=None, ctype="text/html"):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        for k, v in (headers or {}).items():
            self.send_header(k, v)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        p = self.path
        if p == "/ok":
            return self.send(200, b"<title>Fine page</title>")
        if p == "/gone":
            return self.send(404, b"nope")
        if p == "/removed":
            return self.send(410)
        if p == "/soft404":
            return self.send(200, b"<html><title>Page not found | Some City</title></html>")
        if p == "/moved":
            return self.send(301, headers={"Location": "/ok"})
        if p == "/moved-temp":
            return self.send(307, headers={"Location": "/elsewhere"})
        if p == "/elsewhere":
            return self.send(200, b"<title>Another page</title>")
        if p == "/cookie-loop":  # redirects to itself until a cookie is set (store-locator pattern)
            if "seen=1" in (self.headers.get("Cookie") or ""):
                return self.send(200, b"<title>Store</title>")
            return self.send(307, headers={"Location": "/cookie-loop", "Set-Cookie": "seen=1; Path=/"})
        if p == "/loop":
            return self.send(302, headers={"Location": "/loop"})
        if p == "/picky":  # 406 unless the client sends a browser-like Accept header
            return self.send(200, b"<title>ok</title>") if "text/html" in (self.headers.get("Accept") or "") else self.send(406)
        if p == "/forbidden":
            return self.send(403)
        if p == "/slowdown":
            return self.send(429)
        if p == "/down":
            return self.send(503)
        if p == "/flaky":  # fails twice, then works
            STATE["flaky"] += 1
            return self.send(503) if STATE["flaky"] < 3 else self.send(200, b"<title>back</title>")
        if p == "/drop":
            self.connection.close()
            return
        if p == "/no-more-waiting-%E2%80%93-presto":
            return self.send(200, b"<title>dash ok</title>")
        if p == "/slow":
            time.sleep(2)
            return self.send(200, b"<title>slow</title>")
        if p == "/file.pdf":
            return self.send(200, b"%PDF-1.4", ctype="application/pdf")
        return self.send(404)


class CheckerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        cls.base = f"http://127.0.0.1:{cls.srv.server_address[1]}"
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def run_check(self, path, **kw):
        kw.setdefault("timeout", 1)
        kw.setdefault("retries", 3)
        kw.setdefault("pause", (0.05,))
        return cl.check(self.base + path, **kw)

    def test_ok(self):
        self.assertEqual(self.run_check("/ok")["group"], "ok")
        self.assertEqual(self.run_check("/file.pdf")["group"], "ok")

    def test_broken(self):
        self.assertEqual(self.run_check("/gone")["group"], "broken")
        self.assertEqual(self.run_check("/removed")["group"], "broken")

    def test_soft_404_is_broken(self):
        r = self.run_check("/soft404")
        self.assertEqual(r["group"], "broken")
        self.assertIn("not found", r["note"])

    def test_redirects_followed(self):
        self.assertEqual(self.run_check("/moved")["group"], "redirected")
        r = self.run_check("/moved-temp")
        self.assertEqual(r["group"], "redirected")
        self.assertTrue(r["final"].endswith("/elsewhere"))

    def test_cookie_redirect_loop_resolves(self):
        self.assertEqual(self.run_check("/cookie-loop")["group"], "ok")

    def test_real_redirect_loop_needs_manual_check(self):
        r = self.run_check("/loop")
        self.assertEqual(r["group"], "manual")

    def test_browser_accept_header_avoids_406(self):
        self.assertEqual(self.run_check("/picky")["group"], "ok")

    def test_restricted(self):
        self.assertEqual(self.run_check("/forbidden")["group"], "restricted")
        r = self.run_check("/slowdown", retries=2)
        self.assertEqual(r["group"], "restricted")
        self.assertEqual(r["tries"], 2)

    def test_temporary_after_retries(self):
        r = self.run_check("/down", retries=3)
        self.assertEqual(r["group"], "temporary")
        self.assertEqual(r["tries"], 3)
        self.assertEqual(self.run_check("/drop", retries=2)["group"], "temporary")
        self.assertEqual(self.run_check("/slow", timeout=0.3, retries=1)["group"], "temporary")

    def test_retry_recovers(self):
        STATE["flaky"] = 0
        r = self.run_check("/flaky", retries=3)
        self.assertEqual(r["group"], "ok")
        self.assertEqual(r["tries"], 3)

    def test_unicode_dash_is_encoded(self):
        # The live Metrolinx link contains an en dash; the old checker crashed with UnicodeEncodeError.
        self.assertEqual(self.run_check("/no-more-waiting-–-presto")["group"], "ok")
        self.assertEqual(cl.encode("https://x.ca/a-–-b?q=é"), "https://x.ca/a-%E2%80%93-b?q=%C3%A9")
        self.assertEqual(cl.encode("https://x.ca/a%20b"), "https://x.ca/a%20b")  # already encoded stays the same

    def test_email_is_not_a_web_address(self):
        r = cl.check("https://liviermiko@example.ca")
        self.assertEqual(r["group"], "invalid")
        self.assertIn("email", r["note"])

    def test_unknown_domain_is_broken(self):
        r = cl.check("https://no-such-site.invalid/", timeout=2, retries=2, pause=(0.01,))
        self.assertIn(r["group"], ("broken", "temporary"))  # broken when DNS answers "no such name"; temporary if DNS itself is unreachable

    def test_same_place(self):
        self.assertTrue(cl.same_place("http://www.a.ca/x/", "https://a.ca/x"))
        self.assertFalse(cl.same_place("https://a.ca/x", "https://a.ca/"))

    def test_report_and_exit_code_rules(self):
        tmp = tempfile.mkdtemp()
        try:
            res = {"https://a.ca/1": {"group": "broken", "code": 404, "final": "", "note": "HTTP 404", "tries": 1},
                   "https://a.ca/2": {"group": "restricted", "code": 403, "final": "", "note": "HTTP 403", "tries": 1},
                   "https://a.ca/3": {"group": "ok", "code": 200, "final": "https://a.ca/3", "note": "", "tries": 1}}
            urls = {u: {"src/content.js"} for u in res}
            counts, lines = cl.write_report(res, urls, f"{tmp}/r.md", f"{tmp}/r.json", time.time())
            self.assertEqual(counts["broken"], 1)
            md = open(f"{tmp}/r.md").read()
            self.assertIn("## Broken - fix these (1)", md)
            self.assertIn("https://a.ca/1 (HTTP 404) - used in src/content.js", md)
            self.assertEqual(json.load(open(f"{tmp}/r.json"))["counts"]["restricted"], 1)
        finally:
            shutil.rmtree(tmp)


class CorrectionsTests(unittest.TestCase):
    """The corrections file must keep matching the City's values and must never drop a location."""

    def setUp(self):
        self.root = os.path.dirname(HERE)
        ns = {"__name__": "x", "__file__": os.path.join(HERE, "apply_link_corrections.py")}
        exec(open(ns["__file__"], encoding="utf-8").read(), ns)
        self.apply = ns["apply"]
        self.doc = json.load(open(os.path.join(self.root, "data", "link-corrections.json"), encoding="utf-8"))

    def test_all_corrections_in_place(self):
        changed, already, problems = self.apply(os.path.join(self.root, "data", "layers"), check_only=True)
        self.assertEqual(problems, [])
        self.assertEqual(already, len(self.doc["corrections"]))

    def test_apply_on_original_city_values_is_idempotent(self):
        tmp = tempfile.mkdtemp()
        try:
            os.makedirs(f"{tmp}/layers")
            layers = {c["layer"] for c in self.doc["corrections"]}
            for layer in layers:  # rebuild the City's original values from urlSource
                recs = json.load(open(os.path.join(self.root, "data", "layers", f"{layer}.json"), encoding="utf-8"))
                n = len(recs)
                for r in recs:
                    if "urlSource" in r:
                        r["url"] = r.pop("urlSource")
                        r["details"] = [d for d in r["details"] if d[0] != "Website"]
                        if r["id"] == "eon-13735":
                            r["url"] = "https://someone@eyetfrp.ca"
                json.dump(recs, open(f"{tmp}/layers/{layer}.json", "w", encoding="utf-8"))
                self.assertEqual(n, len(recs))
            c1 = self.apply(f"{tmp}/layers")
            c2 = self.apply(f"{tmp}/layers")
            self.assertEqual((c1[0], c1[2]), (len(self.doc["corrections"]), []))
            self.assertEqual((c2[0], c2[1], c2[2]), (0, len(self.doc["corrections"]), []))
            for layer in layers:
                fresh = json.load(open(f"{tmp}/layers/{layer}.json", encoding="utf-8"))
                live = json.load(open(os.path.join(self.root, "data", "layers", f"{layer}.json"), encoding="utf-8"))
                self.assertEqual(len(fresh), len(live))
                self.assertEqual([r.get("url") for r in fresh], [r.get("url") for r in live])
                self.assertNotIn("someone@", json.dumps(fresh))
        finally:
            shutil.rmtree(tmp)

    def test_hidden_records_keep_location(self):
        for c in self.doc["corrections"]:
            recs = {r["id"]: r for r in json.load(open(os.path.join(self.root, "data", "layers", f"{c['layer']}.json"), encoding="utf-8"))}
            r = recs[c["id"]]
            self.assertTrue(r["name"] and r["address"] and r["lat"] and r["lng"], c["id"])
            if c["action"] == "hide":
                self.assertIsNone(r["url"])
                self.assertTrue(any(d[0] == "Website" for d in r["details"]))
            else:
                self.assertTrue(r["url"].startswith("https://"))

    def test_no_email_published(self):
        for f in os.listdir(os.path.join(self.root, "data", "layers")):
            text = open(os.path.join(self.root, "data", "layers", f), encoding="utf-8").read()
            self.assertNotIn("liviermiko", text, f)
        self.assertNotIn("liviermiko", open(os.path.join(self.root, "data", "link-corrections.json"), encoding="utf-8").read())


if __name__ == "__main__":
    unittest.main(verbosity=2, warnings="ignore")
