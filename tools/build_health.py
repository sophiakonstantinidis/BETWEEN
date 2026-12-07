"""Builds the health and government-office map layers.

Inputs (kept private in tools/sources/, never published):
  moh/mohserlo-toronto.json        Ontario Ministry of Health Service Provider Locations,
                                    Toronto records, downloaded through the browser
                                    (the build shell has no internet).
  verified/emergency.json           Hand-checked emergency departments.
  verified/serviceontario.json      ServiceOntario offices copied from ontario.ca.
  verified/servicecanada.json       Service Canada Centres copied from Service Canada.

Outputs: data/layers/{hospitals,emergency,chc,pharmacies,serviceontario,servicecanada}.json
and matching entries in data/sources.json (replaced on every run).

Every Ministry record is either written or counted in an exclusion with a reason.

Usage: python3 -I tools/build_health.py <repo_dir>
"""

import json, math, os, re, sys, collections

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
SRC = os.path.join(ROOT, "tools", "sources")
LAY = os.path.join(ROOT, "data", "layers")
BBOX = (-79.64, 43.58, -79.11, 43.86)  # City of Toronto, with a small margin

moh = json.load(open(os.path.join(SRC, "moh", "mohserlo-toronto.json"), encoding="utf-8"))
F = {k: i for i, k in enumerate(moh["fields"])}
postal = json.load(open(os.path.join(ROOT, "data", "postal.json"), encoding="utf-8"))
ed = json.load(open(os.path.join(SRC, "verified", "emergency.json"), encoding="utf-8"))
so = json.load(open(os.path.join(SRC, "verified", "serviceontario.json"), encoding="utf-8"))
sc = json.load(open(os.path.join(SRC, "verified", "servicecanada.json"), encoding="utf-8"))
MOH_DL = moh["downloaded"]


def km(a, b, c, d):
    r = math.pi / 180
    x = math.sin((c - a) * r / 2) ** 2 + math.cos(a * r) * math.cos(c * r) * math.sin((d - b) * r / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(x))


# Spelling mistakes found in the Ministry file (checked against the street names used by
# the other records and, for hospitals, the hospital's own website).
STREET_FIX = [
    (r"\bBathrust\b", "Bathurst"),
    (r"\bStelles\b", "Steeles"),
    (r"\bSt\.? Claire\b", "St. Clair"),
    (r"\bMartingrove\b", "Martin Grove"),
    (r"\bMariee\b", "Marlee"),
    (r"\bEglington\b", "Eglinton"),
    (r"\s{2,}", " "),
]
COMMUNITY_FIX = {"Scarborouh": "Scarborough"}
# Address corrections confirmed on the organization's own site.
ADDRESS_FIX = {
    "Scarborough Health Network - Scarborough General": ("3050 Lawrence Avenue East", "https://www.shn.ca/?p=14591"),
}
# Records left out, with the reason shown in the sources page.
EXCLUDE = {
    "Ontario Prevention Clinic": (
        "Location doesn't match the address",
        "Pin is about 6 km from the listed address (180 Bloor Street West).",
    ),
    "Concord Speciality Pharmacy": (
        "Outside the City of Toronto",
        "Vaughan postal code (L4K) for an address on the Vaughan side of Steeles Avenue.",
    ),
    "Drugsmart Pharmacy #006": (
        "Outside the City of Toronto",
        "Toronto Pearson airport, Mississauga (postal code L5P).",
    ),
}
# Hospitals the Ministry lists that have no emergency department (checked 2026-12-02).
NOT_ED = {
    "Women's College Hospital": "No. Women's College Hospital says emergency services are not available there.",
    "Trillium Health Partners- Queensway": "No. This site has an urgent care centre, not an emergency department (Ontario Health atHome).",
    "Centre For Addiction and Mental Health - College Street Site": "No. CAMH's emergency department is at the Queen Street site, 1051 Queen Street West.",
}


def fix_street(s):
    s = (s or "").strip()
    for a, b in STREET_FIX:
        s = re.sub(a, b, s)
    return s.strip()


def fmt_postal(p):
    p = (p or "").replace(" ", "").upper()
    return f"{p[:3]} {p[3:]}" if len(p) == 6 else ""


def tidy_name(n):
    n = re.sub(r"\s+-\s*|\s*-\s+", " – ", n.strip())
    n = re.sub(r"\s{2,}", " ", n)
    return n


def postal_ok(pc, lat, lng):
    """True when the postal code agrees with the pin: within 0.6 km of a known full postal code,
    or within the usual size of its postal area. Wrong postal codes are not shown."""
    pc = pc.replace(" ", "")
    if pc in postal["full"]:
        p = postal["full"][pc]
        return km(lat, lng, p[0], p[1]) <= 0.6
    f = postal["fsa"].get(pc[:3])
    if not f:
        return False
    return km(lat, lng, f[0], f[1]) <= 5


def hours_text(h, m):
    """'9 a.m.' style, matching the library hours already in Between."""

    def one(t):
        hh, mm = int(t), round((t - int(t)) * 60)
        hh %= 24
        suf = "a.m." if hh < 12 else "p.m."
        h12 = hh % 12 or 12
        return f"{h12}{':%02d' % mm if mm else ''} {suf}"

    return f"{one(h)} to {one(h + m / 60)}"


DAYS = [("mon", "Mon"), ("tue", "Tue"), ("wed", "Wed"), ("thu", "Thu"), ("fri", "Fri"), ("sat", "Sat"), ("sun", "Sun")]
manifest_new = []
sizes = {}


def write(layer_id, rows):
    path = os.path.join(LAY, f"{layer_id}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(rows, f, ensure_ascii=False, separators=(",", ":"))
    sizes[layer_id] = os.path.getsize(path)


# ---------------------------------------------------------------- Ministry of Health records
ed_by_moh = {e["moh"]: e for e in ed["sites"]}
no_ed = {x["name"] for x in ed["excluded"]}
cnt = {"H": collections.Counter(), "C": collections.Counter(), "P": collections.Counter()}
total = collections.Counter()
out = {"H": [], "C": [], "P": []}
postal_hidden = collections.Counter()
seen_rx = set()

for r in moh["rows"]:
    t = r[F["TYPE"]]
    total[t] += 1
    name = (r[F["ENGLISH_NAME"]] or "").strip()
    lat, lng = r[F["lat"]], r[F["lng"]]
    pc = fmt_postal(r[F["POSTAL_CODE"]])
    if name in EXCLUDE:
        cnt[t][EXCLUDE[name][0]] += 1
        continue
    if not (BBOX[0] <= lng <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]):
        cnt[t]["Outside the City of Toronto"] += 1
        continue
    a1 = fix_street(r[F["ADDRESS_LINE_1"]])
    a2 = fix_street(r[F["ADDRESS_LINE_2"]])
    if name in ADDRESS_FIX:
        a1 = ADDRESS_FIX[name][0]
    if not a1:
        cnt[t]["No street address"] += 1
        continue
    comm = COMMUNITY_FIX.get(r[F["COMMUNITY"]], r[F["COMMUNITY"]] or "Toronto")
    show_pc = pc if pc and postal_ok(pc, lat, lng) else ""
    if pc and not show_pc:
        postal_hidden[t] += 1
    street = a1 + (f", {a2}" if a2 and not re.match(r"^(none|null)$", a2, re.I) else "")
    address = f"{street}, {comm}" + (f", ON {show_pc}" if show_pc else ", ON")
    if t == "P":
        key = (name.lower(), a1.lower())
        if key in seen_rx:
            cnt[t]["Duplicate record"] += 1
            continue
        seen_rx.add(key)
    pre = {"H": "hosp", "C": "chc", "P": "rx"}[t]
    rec = {
        "id": f"{pre}-{r[F['OGF_ID']]}",
        "layer": {"H": "hospitals", "C": "chc", "P": "pharmacies"}[t],
        "name": tidy_name(name),
        "address": address,
        "lat": round(lat, 6),
        "lng": round(lng, 6),
    }
    if show_pc:
        rec["postal"] = show_pc
    det = []
    if t == "H":
        org = (r[F["ENGLISH_NAME_ALT"]] or "").strip()
        if org and org.lower() not in name.lower():
            det.append(["Organization", org])
        det.append(
            [
                "Ministry listing",
                "Main hospital site" if r[F["SERVICE_TYPE_DETAIL"]] == "Corporation" else "Hospital site",
            ]
        )
        e = ed_by_moh.get(name)
        if e:
            det.append(
                [
                    "Emergency department",
                    f"Yes. Checked {ed['checked']} on the hospital's website. See the Emergency departments layer.",
                ]
            )
            rec["edId"] = e["id"]
        elif name in NOT_ED:
            det.append(["Emergency department", NOT_ED[name]])
        else:
            det.append(
                [
                    "Emergency department",
                    "Not on Between's checked list. Many hospitals here are rehabilitation, mental health, surgical or specialty hospitals without one.",
                ]
            )
        if name in ADDRESS_FIX:
            det.append(["Address", "Corrected from the Ministry file using the hospital's website"])
    elif t == "C":
        det.append(["Ministry listing", "Main site" if r[F["SERVICE_TYPE_DETAIL"]] == "Site" else "Satellite site"])
    else:
        det.append(["Ministry listing", "Retail pharmacy"])
    if t == "P":
        del rec["layer"]  # the app knows the layer from the file; this keeps the biggest file small
    else:
        rec["details"] = det
    out[t].append(rec)

for t in out:
    out[t].sort(key=lambda x: x["name"].lower())

write("hospitals", out["H"])
write("chc", out["C"])
write("pharmacies", out["P"])

MOH_META = {
    "publisher": "Ontario Ministry of Health (Ontario GeoHub / Land Information Ontario)",
    "url": "https://data.ontario.ca/dataset/ministry-of-health-service-provider-locations-mohserlo",
    "urlVerified": True,
    "licence": "Open Government Licence – Ontario",
    "format": "ArcGIS map service query (JSON), WGS84",
    "file": "LIO_Open09/MapServer/26 – Toronto records",
    "downloaded": MOH_DL,
}
MOH_LIMITS = [
    "Ontario says these locations are for planning purposes and should not be used for operational or navigation purposes. BETWEEN shows them with a note to confirm before you go.",
    "The Ministry file has no phone numbers, websites or opening hours. BETWEEN doesn't add any it hasn't checked.",
    "The Ministry updates the dataset about once a year, so recent openings, moves and closures may be missing.",
    "Postal codes with obvious errors (for example a Waterloo-area code on a Toronto address) are not shown.",
    "Some records had spelling mistakes in street names (for example 'Bathrust', 'Stelles', 'Eglington'); BETWEEN corrects these. Postal codes that don't match the pin location are not shown.",
]


def moh_source(sid, title, use, rows, t, extra=None):
    kept = len(rows)
    excl = dict(cnt[t])
    m = dict(id=sid, title=title, **MOH_META, use=use, limitations=MOH_LIMITS + (extra or []))
    m.update(
        {
            "recordsInFile": total[t],
            "recordsShown": kept,
            "recordsWithoutMapPin": 0,
            "exclusions": excl,
            "postalCodesHidden": postal_hidden[t],
        }
    )
    assert kept + sum(excl.values()) == total[t], (sid, kept, excl, total[t])
    manifest_new.append(m)


moh_source(
    "hospitals",
    "Ministry of Health Service Provider Locations – Hospitals",
    "Map layer of hospital sites in Toronto. Hospitals with a checked emergency department are marked.",
    out["H"],
    "H",
    [
        "The Ministry lists every kind of hospital, including rehabilitation, mental health, complex care, hospice, private surgical and specialty hospitals. Not every hospital has an emergency department.",
        "Scarborough General Hospital's address is listed as 3030 Lawrence Avenue East in the Ministry file; BETWEEN uses 3050 Lawrence Avenue East, as shown on Scarborough Health Network's website (checked 2026-12-02).",
    ],
)
moh_source(
    "chc",
    "Ministry of Health Service Provider Locations – Community Health Centres",
    "Map layer of community health centre main sites and satellite sites in Toronto.",
    out["C"],
    "C",
    [
        "Many community health centres serve people who are registered with them or who live in a certain area. Call before you go."
    ],
)
moh_source(
    "pharmacies",
    "Ministry of Health Service Provider Locations – Retail pharmacies",
    "Map layer of retail pharmacies in Toronto. Loaded only when you turn on Pharmacies.",
    out["P"],
    "P",
    ["Hospital outpatient dispensaries are not included."],
)

# ---------------------------------------------------------------- Emergency departments (hand-checked)
rows = []
for e in ed["sites"]:
    det = [["Hospital", e["org"]]]
    if e.get("where"):
        det.append(["Where to go", e["where"]])
    if e.get("note"):
        det.append(["Good to know", e["note"]])
    det.append(["Checked", f"{ed['checked']} on {e['url'].split('/')[2].replace('www.', '')}"])
    rec = {
        "id": e["id"],
        "layer": "emergency",
        "name": e["name"],
        "address": e["address"],
        "lat": e["lat"],
        "lng": e["lng"],
        "url": e["url"],
        "urlLabel": "Hospital's emergency page",
        "details": det,
        "checked": ed["checked"],
    }
    if e["phone"]:
        rec["phone"] = e["phone"]
    if e["hours"]:
        rec["hours"] = (
            f"{e['hours']} (according to {e['hoursSource'].split('/')[2].replace('www.', '')}, checked {ed['checked']})"
        )
    rows.append(rec)
write("emergency", rows)
manifest_new.append(
    {
        "id": "emergency",
        "title": "Toronto emergency departments – checked by BETWEEN",
        "publisher": "Each hospital's own website (and Ontario Health atHome's health services directory where noted)",
        "url": "https://www.ontario.ca/page/time-spent-emergency-department",
        "urlVerified": True,
        "format": "Hand-checked list",
        "file": "tools/sources/verified/emergency.json",
        "downloaded": ed["checked"],
        "use": "Map layer of the 15 hospital emergency departments in Toronto, including SickKids (children) and CAMH (mental health).",
        "limitations": [
            "No open dataset says which hospitals have an emergency department, so BETWEEN checked each one by hand on the hospital's website.",
            "BETWEEN never shows wait times or whether a department is busy or open right now. Hours are shown only when the hospital or Ontario Health atHome states them.",
            "Coverage: these 15 are every emergency department with a Toronto address in Ontario Health atHome's Toronto Central, Central and Central West directories (checked 2026-12-02).",
            "Not included because they have no emergency department: Women's College Hospital, the Queensway Health Centre (urgent care only), CAMH's College Street site (its emergency department is on Queen Street), Humber River's Finch and Church sites, North York General's Branson site, and rehabilitation, complex care, hospice, surgical and specialty hospitals.",
            "Recheck every 3 months.",
        ],
        "recordsInFile": len(ed["sites"]),
        "recordsShown": len(rows),
        "recordsWithoutMapPin": 0,
        "exclusions": {},
    }
)

# ---------------------------------------------------------------- ServiceOntario (copied from ontario.ca)
rows = []
for s in so["sites"]:
    week = []
    for k, lab in DAYS:
        h = s["hours"].get(k)
        week.append([lab, hours_text(*h) if h else "Closed"])
    feats = []
    if s["health"]:
        feats.append("Health card services")
    if s["photo"]:
        feats.append("Ontario Photo Card")
    if s["dl"]:
        feats.append("Driver's licence services")
    det = []
    if s["at"]:
        det.append(["Located at", s["at"]])
    if s["entrance"] == "N":
        det.append(["Accessibility", "ontario.ca does not list an accessible entrance at this office"])
    if s["note"]:
        det.append(["Note", s["note"]])
    det.append(["Checked", f"{so['checked']} on ontario.ca. Hours can change on holidays."])
    rows.append(
        {
            "id": f"so-{s['so']}",
            "layer": "serviceontario",
            "name": f"ServiceOntario {s['name']}",
            "address": f"{s['street']}, Toronto, ON {s['postal']}",
            "postal": s["postal"],
            "lat": round(s["lat"], 6),
            "lng": round(s["lng"], 6),
            "phone": s["phone"],
            "url": f"https://www.ontario.ca/locations/serviceontario/{s['slug']}",
            "urlLabel": "Office page on ontario.ca",
            "week": week,
            "features": feats,
            "details": det,
            "health": s["health"],
            "checked": so["checked"],
        }
    )
write("serviceontario", rows)
manifest_new.append(
    {
        "id": "serviceontario",
        "title": "ServiceOntario locations – Toronto",
        "publisher": "Government of Ontario (ontario.ca)",
        "url": so["listSource"],
        "urlVerified": True,
        "format": "Copied from official location pages",
        "file": "tools/sources/verified/serviceontario.json",
        "downloaded": so["checked"],
        "use": "Map layer of the 20 ServiceOntario offices in Toronto with hours, phone numbers and the main services offered.",
        "limitations": [
            "Not an open dataset: BETWEEN copied the details from ontario.ca's location pages and the hours those pages use.",
            "Hours are the regular weekly hours on the day they were checked. They can change on holidays or at short notice. Check the office page before you go.",
            "Not every office offers every service. Use the office page to confirm a service before you visit.",
            "Recheck every 3 months.",
        ],
        "recordsInFile": len(so["sites"]),
        "recordsShown": len(rows),
        "recordsWithoutMapPin": 0,
        "exclusions": {},
    }
)

# ---------------------------------------------------------------- Service Canada (copied from Service Canada)
rows = []
for s in sc["sites"]:
    det = []
    if s.get("passportOnly"):
        det.append(
            ["Passports", "Passport services only: 10 business days pick-up or by mail, express and urgent pick-up"]
        )
    elif s.get("passportPickup") and not s.get("note"):
        det.append(["Passports", "10 business days pick-up or by mail, express and urgent pick-up"])
    elif not s.get("passportPickup"):
        det.append(["Passports", "Applications accepted, delivered by mail in 20 business days (no pick-up here)"])
    if s.get("note"):
        det.append(["Note", s["note"]])
    det.append(
        ["Pin location", "Placed from the official street address (Service Canada doesn't publish map coordinates)"]
    )
    det.append(["Checked", f"{sc['checked']} on Service Canada's office finder. Hours can change on holidays."])
    rows.append(
        {
            "id": f"sc-{s['posui']}",
            "layer": "servicecanada",
            "name": s["name"],
            "address": f"{s['street']}, Toronto, ON {s['postal']}",
            "postal": s["postal"],
            "lat": s["lat"],
            "lng": s["lng"],
            "phone": s.get("phone", sc["phone"]),
            "url": s["url"],
            "urlLabel": "Office page on canada.ca",
            "hours": s["hours"],
            "passport": bool(s.get("passportPickup")),
            "details": det,
            "checked": sc["checked"],
        }
    )
write("servicecanada", rows)
manifest_new.append(
    {
        "id": "servicecanada",
        "title": "Service Canada Centres – Toronto",
        "publisher": "Government of Canada – Service Canada",
        "url": sc["listSource"],
        "urlVerified": True,
        "format": "Copied from official office pages",
        "file": "tools/sources/verified/servicecanada.json",
        "downloaded": sc["checked"],
        "use": "Map layer of the 8 Service Canada Centres in Toronto and the downtown passport office, with hours and passport services.",
        "limitations": [
            "Not an open dataset: BETWEEN checked each office's page in Service Canada's office finder on 2026-12-02 (addresses, hours, holiday notices, passport services).",
            "The phone number shown is Service Canada's general line (1 800 O-Canada). Passport services have their own number.",
            "Pin positions were placed once from each official street address using OpenStreetMap's address search, then checked against the postal area.",
            "Hours can change on holidays. Check the office page before you go. Recheck every 3 months.",
        ],
        "recordsInFile": len(sc["sites"]),
        "recordsShown": len(rows),
        "recordsWithoutMapPin": 0,
        "exclusions": {},
    }
)

# ---------------------------------------------------------------- sources.json (replace our entries, keep the rest)
sp = os.path.join(ROOT, "data", "sources.json")
src = json.load(open(sp, encoding="utf-8"))
ids = {m["id"] for m in manifest_new}
src["sources"] = [m for m in src["sources"] if m["id"] not in ids] + manifest_new
json.dump(src, open(sp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

for m in manifest_new:
    print(
        f"{m['id']:15s} shown {m['recordsShown']:5d} of {m['recordsInFile']:5d}  excluded {m['exclusions']}  file {sizes[m['id']] / 1024:.1f} KB"
        + (f"  postal hidden {m.get('postalCodesHidden')}" if "postalCodesHidden" in m else "")
    )
