"""BETWEEN data pipeline.

Reads the raw Toronto Open Data downloads and writes lean, app-ready layer files
plus a provenance manifest. Every input record is either written to a layer or
counted in an explicit exclusion with a reason - nothing is silently dropped.

Usage: python3 -I build_data.py <raw_dir> <out_dir>
"""

import json, os, sys, re, statistics, datetime, collections

RAW, OUT = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(OUT, "layers"), exist_ok=True)

BBOX = (-79.70, 43.55, -79.10, 43.90)
NULLS = {None, "", "None", "none", " ", "NULL", "null"}


def clean(v):
    if isinstance(v, str):
        v = re.sub(r"\s+", " ", v).strip()
    return None if v in NULLS else v


def load(name):
    with open(os.path.join(RAW, name), encoding="utf-8") as f:
        return json.load(f)


def point(geom):
    if not geom:
        return None
    c = geom["coordinates"]
    if geom["type"] == "MultiPoint":
        if not c:
            return None
        c = c[0]
    lng, lat = float(c[0]), float(c[1])
    if not (BBOX[0] <= lng <= BBOX[2] and BBOX[1] <= lat <= BBOX[3]):
        return None
    return round(lat, 6), round(lng, 6)


def fmt_postal(p):
    p = clean(p)
    if not p:
        return None
    p = p.replace(" ", "").upper()
    return f"{p[:3]} {p[3:]}" if len(p) == 6 else p


def titlecase_addr(a):
    a = clean(a)
    if not a:
        return None
    if a.isupper():
        a = a.title()
        a = re.sub(r"\b(Ave|St|Rd|Dr|Blvd|Cres|Crt|Pl|Sq|Pkwy|Hwy|Ln|Cir|Gdns|Terr|Trl|Way)\b", lambda m: m.group(0), a)
        a = re.sub(r"\b([NSEW])\b", lambda m: m.group(0).upper(), a)
    return a


def mtime_date(name):
    ts = os.path.getmtime(os.path.join(RAW, name))
    return datetime.datetime.fromtimestamp(ts, datetime.timezone(datetime.timedelta(hours=-5))).date().isoformat()


def phone(p):
    p = clean(p)
    if not p:
        return None
    return p


def url(u):
    u = clean(u)
    if not u:
        return None
    if not u.startswith("http"):
        if "@" in u.split("/")[0]:
            return None  # an email address in a website field is not a web address (and Between does not publish contact emails)
        u = "https://" + u
    return u


DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
DAY_LABEL = {"mon": "Mon", "tue": "Tue", "wed": "Wed", "thu": "Thu", "fri": "Fri", "sat": "Sat", "sun": "Sun"}


def hhmm(v):
    v = clean(v)
    if not v:
        return None
    if v in ("CALL", "CLOSED"):
        return v
    if re.fullmatch(r"\d{4}", v):
        h, m = int(v[:2]), int(v[2:])
        suf = "a.m." if h < 12 or h == 24 else "p.m."
        h12 = h % 12 or 12
        return f"{h12}:{m:02d} {suf}" if m else f"{h12} {suf}"
    return v


manifest = []
fsa_points = collections.defaultdict(list)
postal_points = {}
all_records = []


def collect_postal(postal, lat, lng):
    if not postal:
        return
    p = postal.replace(" ", "").upper()
    if re.fullmatch(r"M\d[A-Z]\d[A-Z]\d", p):
        fsa_points[p[:3]].append((lat, lng))
        postal_points.setdefault(p, (lat, lng))


def write_layer(layer_id, records):
    path = os.path.join(OUT, "layers", f"{layer_id}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, separators=(",", ":"))
    return os.path.getsize(path)


def add_source(meta, total, kept, excluded, nopin=0):
    assert kept + sum(excluded.values()) + nopin == total, (meta["id"], total, kept, excluded, nopin)
    meta.update({"recordsInFile": total, "recordsShown": kept, "recordsWithoutMapPin": nopin, "exclusions": excluded})
    manifest.append(meta)


# ---------------------------------------------------------------- Washrooms
F = "Washroom Facilities - 4326 (1).geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
STATUS = {"1": ("open", "Open"), "0": ("closed", "Closed"), "2": ("partial", "Partly open")}
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    st_code, st_label = STATUS.get(str(p["Status"]), ("unknown", "Status not listed"))
    r = {
        "id": f"wash-{p['ASSET_ID']}",
        "layer": "washrooms",
        "name": clean(p["ALTERNATIVE_NAME"]) or clean(p["AssetName"]),
        "place": clean(p["LOCATION"]),
        "address": titlecase_addr(p["ADDRESS"]),
        "lat": pt[0],
        "lng": pt[1],
        "hours": clean(p["HOURS"]),
        "url": url(p["URL"]),
        "status": st_code,
        "statusLabel": st_label,
        "statusReason": clean(p["Reason"]),
        "statusNote": clean(p["Comments"]),
        "statusDate": clean(p["PostedDate"])[:10] if clean(p["PostedDate"]) else None,
        "details": [
            d
            for d in [
                ["Type", clean(p["TYPE"])],
                ["Accessibility", clean(p["ACCESSIBLE_FEATURES"])],
                ["Where to find it", clean(p["LOCATION_DETAILS"])],
            ]
            if d[1]
        ],
        "tags": [t.strip().lower() for t in (clean(p["TYPE"]) or "").split(",") if t.strip()],
    }
    recs.append(r)
size = write_layer("washrooms", recs)
all_records += recs
add_source(
    {
        "id": "washrooms",
        "title": "Washroom Facilities",
        "publisher": "City of Toronto – Parks, Forestry & Recreation",
        "url": "https://open.toronto.ca/dataset/washroom-facilities/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of City park and community-centre washrooms with open/closed status, hours and accessibility features.",
        "limitations": [
            "Open/closed status is a snapshot from the day the file was downloaded; status changes daily. Check toronto.ca/ParkWashrooms for live status.",
            "Status codes are interpreted as 1 = open, 0 = closed, 2 = partly open, based on the closure reasons attached to each record.",
            "Covers City-run washrooms only, not libraries, malls or private businesses.",
            "Many records give hours as 'View centre hours' rather than times.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Wi-Fi
F = "City of Toronto Free Public WiFi - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if clean(p["has_wifi"]) != "Y":
        excl["Record marked as not having Wi-Fi (has_wifi = N)"] += 1
        continue
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    postal = fmt_postal(p["postal_code"])
    r = {
        "id": f"wifi-{p['objectid']}",
        "layer": "wifi",
        "name": clean(p["public_name"]) or clean(p["location_name"]),
        "address": titlecase_addr(p["address"]),
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["telephone"]),
        "url": url(p["website"]),
        "details": [
            d
            for d in [["Building type", clean(p["building_type"])], ["Neighbourhood", clean(p["neighbourhood"])]]
            if d[1]
        ],
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("wifi", recs)
all_records += recs
add_source(
    {
        "id": "wifi",
        "title": "City of Toronto Free Public WiFi",
        "publisher": "City of Toronto – Technology Services (ConnectTO)",
        "url": "https://open.toronto.ca/dataset/city-of-toronto-free-public-wifi/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of City buildings and public squares offering free public Wi-Fi.",
        "limitations": [
            "Wi-Fi availability depends on the building being open; hours are not included in this dataset.",
            "Libraries also appear in the Library layer; a few sites appear in both.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Libraries
F = "tpl-branch-general-information - 4326.geojson"
feats = load(F)["features"]
recs, services, excl = [], [], collections.Counter()
FLAGS = [
    ("PublicWashroom", "Public washroom"),
    ("DIH", "Digital Innovation Hub"),
    ("YouthHub", "Youth Hub"),
    ("AdultLiteracyProgram", "Adult literacy program"),
    ("KidsStop", "KidsStop early literacy centre"),
]
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        services.append({"name": clean(p["BranchName"]), "url": url(p["Website"]), "phone": phone(p["Telephone"])})
        continue
    postal = fmt_postal(p["PostalCode"])
    feats_ = [label for key, label in FLAGS if str(p.get(key)) == "1"]
    hours = clean(p["Hours"])
    r = {
        "id": f"tpl-{p['BranchCode']}",
        "layer": "libraries",
        "name": f"{clean(p['BranchName'])} Library",
        "address": clean(p["Address"]),
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["Telephone"]),
        "url": url(p["Website"]),
        "hours": hours if hours and hours != "Non-Branch Row" else None,
        "details": [d for d in [["Neighbourhood", clean(p["NBHDName"])]] if d[1]],
        "features": feats_,
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("libraries", recs)
all_records += recs
with open(os.path.join(OUT, "layers", "library-services.json"), "w", encoding="utf-8") as fh:
    json.dump(services, fh, ensure_ascii=False)
add_source(
    {
        "id": "libraries",
        "title": "Library Branch General Information",
        "publisher": "Toronto Public Library",
        "url": "https://open.toronto.ca/dataset/library-branch-general-information/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of library branches with hours, phone and on-site features (public washroom, Digital Innovation Hub, Youth Hub, adult literacy).",
        "limitations": [
            "Hours are regular hours and do not reflect holiday or temporary closures.",
            "Non-branch services (Answerline, Bookmobiles, Home Library Service, etc.) have no location and are listed as services rather than map pins.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
    nopin=len(services),
)

# ---------------------------------------------------------------- Cool spaces
F = "Air Conditioned and Cool Spaces - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
AMEN = {
    "WASHROOMS": "Washrooms",
    "SHOWERS": "Showers",
    "WRT_FNT": "Water fountain",
    "ACCESS": "Accessible",
    "POOL": "Pool",
    "WATER": "Drinking water",
    "WI_FI": "Wi-Fi",
    "GYM": "Gym",
}
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    week = []
    for d in DAYS:
        o, c = hhmm(p[f"{d}Open"]), hhmm(p[f"{d}Close"])
        if o is None and c is None:
            continue
        if o == "CLOSED" or c == "CLOSED":
            week.append([DAY_LABEL[d], "Closed"])
        elif o == "CALL" or c == "CALL":
            week.append([DAY_LABEL[d], "Call to confirm"])
        else:
            week.append([DAY_LABEL[d], f"{o} – {c}"])
    amen = [AMEN.get(t, t.title()) for t in (clean(p["amenities"]) or "").split(":") if t]
    kind = clean(p["locationDesc"])
    r = {
        "id": f"cool-{p['locationId']}",
        "layer": "cooling",
        "name": clean(p["locationName"]),
        "address": clean(p["address"]),
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["phone"]) if clean(p["phone"]) != "311" else "311",
        "url": url(p["url"]),
        "week": week,
        "features": amen,
        "seasonal": True,
        "details": [
            d
            for d in [
                ["Type", f"{clean(p['locationTypeDesc'])} – {kind}" if clean(p["locationTypeDesc"]) != kind else kind],
                ["Note", clean(p["notes"])],
            ]
            if d[1]
        ],
        "kind": kind,
    }
    recs.append(r)
write_layer("cooling", recs)
all_records += recs
add_source(
    {
        "id": "cooling",
        "title": "Air Conditioned and Cool Spaces (Heat Relief Network)",
        "publisher": "City of Toronto – Toronto Public Health",
        "url": "https://open.toronto.ca/dataset/air-conditioned-and-cool-spaces-heat-relief-network/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Seasonal map layer of cool spaces (community centres, pools, splash pads) in the Heat Relief Network.",
        "limitations": [
            "Seasonal only. The City states cool-space locations are inactive outside the heat season and resume May 15; BETWEEN shows a seasonal notice outside that window.",
            "Most records are splash pads and pools, not indoor air-conditioned spaces. The type of each location is shown.",
            "Weekly hours are regular hours and may differ during Heat Warnings.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- EarlyON
F = "EarlyON Child and Family Centres Locations - geometry - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    langs = clean(p["languages"])
    hours = []
    for label, key in [("Drop-in", "dropinHours"), ("Registered programs", "registeredHours")]:
        v = clean(p[key])
        if v:
            hours.append([label, " | ".join(s.strip() for s in v.split("|") if s.strip())])
    full = clean(p["full_address"])
    postal = None
    m = re.search(r"(M\d[A-Z] ?\d[A-Z]\d)$", full or "")
    if m:
        postal = fmt_postal(m.group(1))
    tags = []
    if clean(p["french_language_program"]) == "Yes":
        tags.append("French-language program")
    if clean(p["indigenous_program"]) == "Yes":
        tags.append("Indigenous program")
    r = {
        "id": f"eon-{p['loc_id']}",
        "layer": "earlyon",
        "name": clean(p["program_name"]),
        "address": full,
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["phone"]),
        "url": url(p["website"]),
        "week": hours,
        "features": tags,
        "details": [
            d
            for d in [
                ["Run by", clean(p["agency"])],
                ["Languages offered", langs.replace(";", ",") if langs else None],
                ["Building", clean(p["buildingName"])],
                ["Major intersection", clean(p["major_intersection"])],
                ["In a school", clean(p["school_name"]).title() if clean(p["school_name"]) else None],
            ]
            if d[1]
        ],
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("earlyon", recs)
all_records += recs
add_source(
    {
        "id": "earlyon",
        "title": "EarlyON Child and Family Centres",
        "publisher": "City of Toronto – Children's Services",
        "url": "https://open.toronto.ca/dataset/earlyon-child-and-family-centres/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of free EarlyON programs for children 0–6 and their caregivers, with drop-in hours and languages.",
        "limitations": [
            "Program hours change by season; confirm with the centre before visiting.",
            "Staff names and email addresses in the source are not shown in BETWEEN; the centre phone number and agency website are.",
            "A few websites in the City's file did not work when checked on 2026-12-01 (typos, a parked domain, pages that moved, and two addresses that now lead to an unrelated gambling site). BETWEEN shows the agency's verified official page instead, or no website button; every change is listed in data/link-corrections.json.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Child care
F = "Child care centres - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    postal = fmt_postal(p["PCODE"])
    spaces = [
        [lbl, int(p[k])]
        for lbl, k in [
            ("Infant", "IGSPACE"),
            ("Toddler", "TGSPACE"),
            ("Preschool", "PGSPACE"),
            ("Kindergarten", "KGSPACE"),
            ("School age", "SGSPACE"),
        ]
        if int(p[k] or 0) > 0
    ]
    tags = []
    if p["subsidy"] == "Y":
        tags.append("Has a fee subsidy agreement")
    if p["cwelcc_flag"] == "Y":
        tags.append("In the $10-a-day program (CWELCC)")
    r = {
        "id": f"cc-{p['LOC_ID']}",
        "layer": "childcare",
        "name": clean(p["LOC_NAME"]),
        "address": titlecase_addr(p["ADDRESS"]),
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["PHONE"]),
        "features": tags,
        "details": [
            d
            for d in [
                ["Operator type", clean(p["AUSPICE"])],
                [
                    "Licensed spaces",
                    f"{int(p['TOTSPACE'])} total – " + ", ".join(f"{a}: {b}" for a, b in spaces) if spaces else None,
                ],
                ["Building", clean(p["BLDGNAME"]) or clean(p["bldg_type"])],
            ]
            if d[1]
        ],
        "subsidy": p["subsidy"] == "Y",
        "cwelcc": p["cwelcc_flag"] == "Y",
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("childcare", recs)
all_records += recs
add_source(
    {
        "id": "childcare",
        "title": "Licensed Child Care Centres",
        "publisher": "City of Toronto – Children's Services",
        "url": "https://open.toronto.ca/dataset/licensed-childcare-centres/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of licensed child care centres, filterable by fee subsidy and $10-a-day (CWELCC) participation.",
        "limitations": [
            "Licensed spaces are capacity, not vacancies. BETWEEN never shows a centre as having an open spot.",
            "Fee subsidy requires a separate application to the City; a subsidy agreement does not guarantee a subsidized space.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Long-term care
F = "Long term care locations - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    cityop = clean(p["CITY_OP"]) == "Y"
    postal = fmt_postal(p["POSTAL_CODE"])
    tags = ["City-operated"] if cityop else []
    if clean(p["ADULT_DAY_PROGRAM"]) == "Yes":
        tags.append("Adult day program")
    r = {
        "id": f"ltc-{p['ID']}",
        "layer": "ltc",
        "name": clean(p["NAME"]),
        "address": clean(p["ADDRESS_FULL"]),
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "phone": phone(p["TELEPHONE"]),
        "features": tags,
        "cityOperated": cityop,
        "details": [
            d
            for d in [
                ["Beds", clean(str(p["BEDS"]))],
                ["Respite beds", clean(str(p["RESPITE"])) if str(p["RESPITE"]) != "0" else None],
                ["Operator", "City of Toronto" if cityop else "Not City-operated (listed in City data)"],
            ]
            if d[1]
        ],
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("ltc", recs)
all_records += recs
add_source(
    {
        "id": "ltc",
        "title": "Long Term Care Locations",
        "publisher": "City of Toronto",
        "url": "https://open.toronto.ca/catalogue/?search=Long%20Term%20Care",
        "urlVerified": False,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of long-term care homes in Toronto; the 10 City-operated homes are marked.",
        "limitations": [
            "Applications to any long-term care home in Ontario go through Ontario Health atHome, not the home directly.",
            "Phone numbers are included only for City-operated homes. Some home names may have changed since publication.",
            "Bed counts are capacity, not availability.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Retirement homes
F = "Retirement Homes - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    postal = fmt_postal(p["POSTAL_CODE"])
    r = {
        "id": f"rh-{p['ID']}",
        "layer": "retirement",
        "name": clean(p["NAME"]),
        "address": clean(p["ADDRESS_FULL"]),
        "postal": postal,
        "lat": pt[0],
        "lng": pt[1],
        "details": [
            ["Capacity", clean(str(p["CAPACITY"]))],
            ["Operator", "Private retirement residence (not a government service)"],
        ],
    }
    recs.append(r)
    collect_postal(postal, *pt)
write_layer("retirement", recs)
all_records += recs
add_source(
    {
        "id": "retirement",
        "title": "Retirement Homes",
        "publisher": "City of Toronto",
        "url": "https://open.toronto.ca/dataset/retirement-homes/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of retirement residences, labelled as private (not government) services.",
        "limitations": [
            "Retirement homes are privately operated and charge rent; they are different from publicly funded long-term care.",
            "The source has no phone numbers or websites; names may have changed since publication.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- PRESTO
F = "Presto Card Access - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
TYPE_DESC = {
    "Point of Sale": "Retail point of sale for PRESTO",
    "HSI In-Person": "In-person PRESTO help",
    "Presto Kiosk": "PRESTO kiosk",
}
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if clean(p["ACTIVE"]) != "Y":
        excl["Marked inactive in source (ACTIVE = N)"] += 1
        continue
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    addr = re.sub(r"\.\s{2,}", ", ", p["ADDRESS"].strip()).strip().rstrip(".")
    bt = clean(p["BUILDING_TYPE"])
    free = clean(p["COST_OR_NO_COST"]) == "No Cost"
    tags = [TYPE_DESC.get(bt, bt)]
    if clean(p["IN_PERSON_SUPPORT"]) == "Y":
        tags.append("In-person support")
    tags.append("No cost" if free else "Cost applies")
    r = {
        "id": f"presto-{p['ID']}",
        "layer": "presto",
        "name": clean(p["LOCATION"]),
        "address": addr,
        "lat": pt[0],
        "lng": pt[1],
        "url": url(p["WEBSITE"]),
        "features": tags,
        "details": [["Location type (as listed)", bt], ["Cost (as listed)", clean(p["COST_OR_NO_COST"])]],
    }
    recs.append(r)
write_layer("presto", recs)
all_records += recs
add_source(
    {
        "id": "presto",
        "title": "PRESTO Card Access",
        "publisher": "City of Toronto",
        "url": "https://open.toronto.ca/dataset/presto-card-access/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of PRESTO access points, labelled exactly by the source's location type and cost fields.",
        "limitations": [
            "The dataset does not say which services (buying a card, loading funds, help) each point of sale provides. BETWEEN shows the source's own location type and cost labels rather than guessing.",
            "Most records are in downtown wards; coverage is not citywide.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- POPS
F = "POPS - points - 4326.geojson"
feats = load(F)["features"]
recs, excl = [], collections.Counter()
for f in feats:
    p = f["properties"]
    pt = point(f["geometry"])
    if clean(p["Status"]) != "EXISTING":
        excl["Not built yet (Status = FUTURE)"] += 1
        continue
    if not pt:
        excl["No valid coordinates"] += 1
        continue
    desc = clean(p["Description"])
    r = {
        "id": f"pops-{p['_id']}",
        "layer": "pops",
        "name": clean(p["Short Address"]) or clean(p["Location"]),
        "address": clean(p["Location"]),
        "lat": pt[0],
        "lng": pt[1],
        "url": url(p["Bylaw URL"]),
        "urlLabel": "Planning by-law (PDF)" if clean(p["Bylaw URL"]) else None,
        "image": clean(p["Image URL"]),
        "details": [d for d in [["Description", desc], ["Ward", clean(p["Ward and Number"])]] if d[1]],
    }
    recs.append(r)
write_layer("pops", recs)
all_records += recs
add_source(
    {
        "id": "pops",
        "title": "Privately Owned Publicly-Accessible Spaces (POPS)",
        "publisher": "City of Toronto – City Planning",
        "url": "https://open.toronto.ca/dataset/privately-owned-publicly-available-spaces/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": F,
        "downloaded": mtime_date(F),
        "use": "Map layer of existing privately owned spaces the public may use, such as plazas, courtyards and walkways.",
        "limitations": [
            "These are private property with public access, subject to each site's conditions. BETWEEN does not assume seating, washrooms, shelter or hours unless the description says so.",
            "Most POPS are outdoor.",
        ],
    },
    len(feats),
    len(recs),
    dict(excl),
)

# ---------------------------------------------------------------- Not integrated (documented)
for meta in [
    {
        "id": "shelters-2012",
        "title": "Hostel Services (Homeless Shelter Locations)",
        "publisher": "City of Toronto – Shelter, Support & Housing Administration",
        "url": "https://open.toronto.ca/dataset/hostel-services-homeless-shelter-locations/",
        "urlVerified": True,
        "format": "ESRI Shapefile (WGS84), 2012",
        "file": "shelter-locations-wgs84.zip",
        "downloaded": mtime_date("shelter-locations-wgs84.zip"),
        "status": "not-integrated",
        "use": "Not shown on the map. The files are dated February 2012 and no longer reflect the shelter system.",
        "limitations": [
            "59 records from 2012. Showing them as current shelters could direct people to locations that have closed or changed."
        ],
    },
    {
        "id": "supportive-2012",
        "title": "Supportive Housing Locations – City Operated",
        "publisher": "City of Toronto",
        "url": "https://open.toronto.ca/dataset/supportive-housing-locations-city-operated/",
        "urlVerified": True,
        "format": "ESRI Shapefile (WGS84), 2012",
        "file": "supportive-housing-locations-wgs84 (1).zip",
        "downloaded": mtime_date("supportive-housing-locations-wgs84 (1).zip"),
        "status": "not-integrated",
        "use": "Not shown on the map. The files are dated March 2012.",
        "limitations": ["9 records from 2012; current operation not confirmed."],
    },
    {
        "id": "apartments",
        "title": "Apartment Building Registration",
        "publisher": "City of Toronto – RentSafeTO",
        "url": "https://open.toronto.ca/dataset/apartment-building-registration/",
        "urlVerified": True,
        "format": "JSON",
        "file": "Apartment Building Registration Data.json",
        "downloaded": mtime_date("Apartment Building Registration Data.json"),
        "status": "planned",
        "use": "Planned: tenant building lookup. Not a map layer: records have only a 3-character postal prefix and no coordinates.",
        "limitations": ["3,611 records, no coordinates."],
    },
]:
    manifest.append(meta)

# ---------------------------------------------------------------- Neighbourhood lookup (coordinates + neighbourhood names only)
nb = collections.defaultdict(list)


def nb_add(name, lat, lng):
    name = clean(name)
    if not name:
        return
    name = re.sub(r"\s*\(\d+\)\s*$", "", name).strip()
    nb[name].append((lat, lng))


for f in load("City of Toronto Free Public WiFi - 4326.geojson")["features"]:
    pt = point(f["geometry"])
    if pt:
        nb_add(f["properties"]["neighbourhood"], *pt)
for f in load("tpl-branch-general-information - 4326.geojson")["features"]:
    pt = point(f["geometry"])
    if pt:
        nb_add(f["properties"]["NBHDName"], *pt)
W = "Places of Worship - 4326.geojson"
wf = load(W)["features"]
wpts = 0
worship, wexcl, wnopin, seen = [], collections.Counter(), 0, set()
URLISH = re.compile(r"^(https?://)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(/\S*)?$", re.I)


def w_name(p):
    org, place = clean(p["FTH_ORGANIZATION"]), clean(p["PLACE_NAME"])
    # The City file cuts organization names at 28 characters; prefer the place name when the organization looks cut off.
    n = place if (place and (not org or len(org) >= 28)) else (org or place)
    n = re.sub(r"(\w)'S\b", r"\1's", n)
    return n


for f in wf:
    p = f["properties"]
    pt = point(f["geometry"])
    if pt:
        wpts += 1
        nb_add(p["NEIGHBOURHOOD_NAME"], *pt)
        collect_postal(fmt_postal(p["POSTAL_CODE"]), *pt)
    else:
        wnopin += 1
        continue
    name = w_name(p)
    addr = clean(p["ADDRESS_FULL"])
    key = (re.sub(r"[^a-z0-9]", "", name.lower()), (addr or "").lower())
    if key in seen:
        wexcl["Duplicate record (same name and address)"] += 1
        continue
    seen.add(key)
    faith = clean(p["FTH_FAITH"]) or "Not listed"
    trad = [x for x in [clean(p["FTH_DENOMINATION"]), clean(p["FTH_GROUPING"])] if x and x != "Other"]
    web = clean(p["FTH_WEBSITE"])
    web = url(web) if web and URLISH.match(web) else None
    pc = fmt_postal(p["POSTAL_CODE"])
    nbn = clean(p["NEIGHBOURHOOD_NAME"])
    worship.append(
        {
            "id": f"pow-{p['_id']}",
            "layer": "worship",
            "name": name,
            "address": ", ".join(x for x in [addr, "Toronto, ON" + (f" {pc}" if pc else "")] if x),
            "postal": pc,
            "lat": pt[0],
            "lng": pt[1],
            "faith": faith,
            "url": web,
            "details": [
                d
                for d in [
                    ["Faith tradition", faith + (f" ({', '.join(trad)})" if trad else "")],
                    [
                        "Organization",
                        clean(p["FTH_ORGANIZATION"])
                        if clean(p["FTH_ORGANIZATION"]) != name and len(clean(p["FTH_ORGANIZATION"])) < 28
                        else None,
                    ],
                    ["Neighbourhood", re.sub(r"\s*\(\d+\)\s*$", "", nbn) if nbn else None],
                    ["Ward", clean(p["WARD_NAME"])],
                ]
                if d[1]
            ],
        }
    )
for r in worship:
    for k in [k for k, v in r.items() if v is None]:
        del r[k]
write_layer("worship", worship)
all_records += worship
add_source(
    {
        "id": "worship",
        "title": "Places of Worship",
        "publisher": "City of Toronto",
        "url": "https://open.toronto.ca/dataset/places-of-worship/",
        "urlVerified": True,
        "format": "GeoJSON (WGS84 / EPSG:4326)",
        "file": W,
        "downloaded": mtime_date(W),
        "use": "Map layer and home-page section of places of worship, with name, faith tradition, address and website where listed. The coordinates, postal codes and neighbourhood names also help BETWEEN find the area you search for.",
        "limitations": [
            "The source includes names, email addresses and phone numbers of individual contacts. BETWEEN does not use or publish any contact names, emails or phone numbers.",
            "Faith tradition is shown as the City recorded it (for example, Catholic and Orthodox are listed separately from Christian).",
            "Some organization names in the City file are cut off at 28 characters; BETWEEN shows the place name instead when one is listed.",
            "The City compiled this dataset in 2008 and says it needs to be reviewed, validated and updated (City of Toronto community asset collection page). Records are not dated individually. Call or visit a place's website before you go; some may have moved or closed. The Open Data portal describes the file as a one-off capture of places of worship as of 2006 with no plans to refresh it (checked 2026-12-01). Websites that no longer work are not shown; see data/link-corrections.json.",
            "Postal-code and neighbourhood search is approximate: it centres the map on the area, not an exact address.",
        ],
    },
    len(wf),
    len(worship),
    dict(wexcl),
    wnopin,
)
nbhd = {
    k: [round(statistics.median(a for a, _ in v), 5), round(statistics.median(b for _, b in v), 5)]
    for k, v in nb.items()
}

# ---------------------------------------------------------------- Postal lookup (derived from the open data itself)
fsa = {
    k: [round(statistics.median(a for a, _ in v), 5), round(statistics.median(b for _, b in v), 5), len(v)]
    for k, v in fsa_points.items()
}
with open(os.path.join(OUT, "postal.json"), "w") as f:
    json.dump(
        {"fsa": fsa, "full": {k: list(v) for k, v in postal_points.items()}, "nbhd": nbhd}, f, separators=(",", ":")
    )

with open(os.path.join(OUT, "sources.json"), "w", encoding="utf-8") as f:
    json.dump({"generated": datetime.date.today().isoformat(), "sources": manifest}, f, ensure_ascii=False, indent=1)

# Verified website corrections (tools/apply_link_corrections.py, data/link-corrections.json). Source files stay unchanged.
_ns = {
    "__name__": "apply_link_corrections",
    "__file__": os.path.join(os.path.dirname(os.path.abspath(__file__)), "apply_link_corrections.py"),
}
exec(open(_ns["__file__"], encoding="utf-8").read(), _ns)
_changed, _already, _problems = _ns["apply"](os.path.join(OUT, "layers"))
print(f"link corrections: {_changed} applied, {_already} already in place, {len(_problems)} need review")
for _p in _problems:
    print("  -", _p)

print(
    f"records written: {len(all_records)}; FSAs: {len(fsa)}; full postal codes: {len(postal_points)}; neighbourhoods: {len(nbhd)}"
)
for m in manifest:
    print(
        f"  {m['id']:16s} shown={m.get('recordsShown', '-'):>5} nopin={m.get('recordsWithoutMapPin', '-')} excl={m.get('exclusions', '-')}"
    )
