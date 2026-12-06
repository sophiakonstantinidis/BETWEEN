"""Apply verified website corrections to the City map layers.

The City's open-data files are never edited. This script reads data/link-corrections.json and
updates the built layer files in data/layers/ (or another folder you pass in):

  replace  -> uses the verified official address; the City's original value is kept in "urlSource"
  hide     -> removes only the website button; the original value is kept in "urlSource" and a
              short "Website" note is added. Name, address, phone and map pin are always kept.

It is safe to run more than once. build_data.py runs it automatically after rebuilding the layers.

Run:  python3 -I tools/apply_link_corrections.py            (uses data/layers)
      python3 -I tools/apply_link_corrections.py OUT_DIR    (uses OUT_DIR/layers)
      python3 -I tools/apply_link_corrections.py --check    (reports, changes nothing; exit 1 if a correction no longer matches)
"""

import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REDACTED = "[removed: the City listed a contact email here, not a web address]"
HIDE_NOTE = "Not shown: the website listed in the City's data did not work when Between checked it ({date}). Call or visit before you go."


def norm(u):
    u = (u or "").strip()
    return u if not u or u.startswith(("http://", "https://")) else "https://" + u


def apply(layers_dir, corrections_file=None, check_only=False):
    corrections_file = corrections_file or os.path.join(ROOT, "data", "link-corrections.json")
    doc = json.load(open(corrections_file, encoding="utf-8"))
    by_layer = {}
    for c in doc["corrections"]:
        by_layer.setdefault(c["layer"], []).append(c)
    changed, already, problems = 0, 0, []
    for layer, items in by_layer.items():
        path = os.path.join(layers_dir, f"{layer}.json")
        recs = json.load(open(path, encoding="utf-8"))
        index = {r["id"]: r for r in recs}
        dirty = False
        for c in items:
            r = index.get(c["id"])
            if r is None:
                problems.append(f"{layer}/{c['id']}: record not found (the City may have removed or renumbered it)")
                continue
            original = r.get("urlSource", r.get("url"))
            if c.get("redactSource") and original == REDACTED:
                matches = True
            elif c.get("sourcePattern"):
                matches = bool(re.match(c["sourcePattern"], original or ""))
            else:
                matches = norm(original) == norm(c["sourceValue"])
            if not matches:
                problems.append(
                    f"{layer}/{c['id']}: City value is now {original!r}, expected {c['sourceValue']!r} - review this correction"
                )
                continue
            want = c.get("newValue") if c["action"] == "replace" else None
            note = HIDE_NOTE.format(date=c["checked"])
            done = (
                r.get("url") == want
                and "urlSource" in r
                and (c["action"] != "hide" or ["Website", note] in r.get("details", []))
            )
            if done:
                already += 1
                continue
            if check_only:
                problems.append(f"{layer}/{c['id']}: correction not applied yet")
                continue
            r["urlSource"] = REDACTED if c.get("redactSource") else original
            r["url"] = want
            if c["action"] == "hide":
                r["details"] = [d for d in r.get("details", []) if d[0] != "Website"] + [["Website", note]]
            changed += 1
            dirty = True
        if dirty:
            with open(path, "w", encoding="utf-8") as f:
                json.dump(recs, f, ensure_ascii=False, separators=(",", ":"))
    return changed, already, problems


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    layers = os.path.join(args[0], "layers") if args else os.path.join(ROOT, "data", "layers")
    changed, already, problems = apply(layers, check_only="--check" in sys.argv)
    print(f"Link corrections: {changed} applied, {already} already in place, {len(problems)} need review")
    for p in problems:
        print("  -", p)
    sys.exit(1 if problems else 0)
