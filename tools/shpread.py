"""Minimal pure-Python reader for point shapefiles (.shp + .dbf). No dependencies."""

import struct


def read_dbf(path, encoding="latin-1"):
    with open(path, "rb") as f:
        data = f.read()
    nrec = struct.unpack("<I", data[4:8])[0]
    hlen, rlen = struct.unpack("<HH", data[8:12])
    fields = []
    pos = 32
    while data[pos] != 0x0D:
        name = data[pos : pos + 11].split(b"\x00")[0].decode("ascii")
        ftype = chr(data[pos + 11])
        flen = data[pos + 16]
        fields.append((name, ftype, flen))
        pos += 32
    recs = []
    off = hlen
    for _ in range(nrec):
        rec = data[off : off + rlen]
        off += rlen
        deleted = rec[0:1] == b"*"
        p = 1
        row = {}
        for name, ftype, flen in fields:
            raw = rec[p : p + flen].decode(encoding).strip()
            p += flen
            if ftype in "NF" and raw:
                try:
                    v = float(raw)
                    row[name] = int(v) if v.is_integer() else v
                except ValueError:
                    row[name] = raw
            else:
                row[name] = raw if raw else None
        row["_deleted"] = deleted
        recs.append(row)
    return fields, recs


def read_shp_points(path):
    with open(path, "rb") as f:
        data = f.read()
    shape_type = struct.unpack("<i", data[32:36])[0]
    pts = []
    off = 100
    while off < len(data):
        _num, clen = struct.unpack(">ii", data[off : off + 8])
        off += 8
        st = struct.unpack("<i", data[off : off + 4])[0]
        if st == 0:
            pts.append(None)
        elif st in (1, 11, 21):
            x, y = struct.unpack("<dd", data[off + 4 : off + 20])
            pts.append((x, y))
        else:
            raise ValueError(f"Unsupported shape type {st}")
        off += clen * 2
    return shape_type, pts


def read_point_shapefile(base):
    st, pts = read_shp_points(base + ".shp")
    fields, recs = read_dbf(base + ".dbf")
    if len(pts) != len(recs):
        raise ValueError(f"shp/dbf count mismatch {len(pts)} vs {len(recs)}")
    feats = []
    for p, r in zip(pts, recs):
        feats.append(
            {
                "type": "Feature",
                "geometry": None if p is None else {"type": "Point", "coordinates": list(p)},
                "properties": r,
            }
        )
    return {"type": "FeatureCollection", "features": feats, "_fields": fields, "_shape_type": st}
