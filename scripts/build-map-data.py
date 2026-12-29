#!/usr/bin/env python3
"""Build the self-hosted map data in public/map and src/data/route-paths.json.

Source: Overture Maps Foundation open data (GeoParquet on public S3), which for
these themes is derived from OpenStreetMap and licensed under the ODbL.

Usage:
    python -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt
    .venv/bin/python scripts/build-map-data.py
"""
from __future__ import annotations

import heapq
import json
import math
import os
import sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as pafs
import shapely
from pyproj import Transformer
from shapely.geometry import LineString, Point, box, mapping
from shapely.ops import substring, unary_union

RELEASE = os.environ.get("OVERTURE_RELEASE", "2026-12-16.0")
BBOX = (9.930, 53.535, 10.015, 53.566)  # west, south, east, north
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "map"
STOPS = ROOT / "src" / "data" / "stop-coordinates.json"
PATHS = ROOT / "src" / "data" / "route-paths.json"

THEMES = {
    "water": "base", "land_use": "base", "land": "base", "infrastructure": "base",
    "building": "buildings", "segment": "transportation",
}
TO_M = Transformer.from_crs(4326, 25832, always_xy=True).transform
TO_DEG = Transformer.from_crs(25832, 4326, always_xy=True).transform


def project(fn, geom):
    return shapely.transform(geom, fn, interleaved=False)


CLIP = project(TO_M, box(*BBOX))


def load(kind: str) -> list[dict]:
    options = {}
    if os.environ.get("HTTPS_PROXY"):
        options["proxy_options"] = os.environ["HTTPS_PROXY"]
    if os.environ.get("SSL_CERT_FILE"):
        options["tls_ca_file_path"] = os.environ["SSL_CERT_FILE"]
    s3 = pafs.S3FileSystem(anonymous=True, region="us-west-2", **options)
    path = f"overturemaps-us-west-2/release/{RELEASE}/theme={THEMES[kind]}/type={kind}/"
    w, s, e, n = BBOX
    f = lambda k: pc.field("bbox", k)
    where = (f("xmin") < e) & (f("xmax") > w) & (f("ymin") < n) & (f("ymax") > s)
    wanted = ["names", "subtype", "class", "geometry", "height", "connectors",
              "access_restrictions", "is_underground", "level", "level_rules"]
    dataset = ds.dataset(path, filesystem=s3)
    columns = [c for c in wanted if c in dataset.schema.names]
    rows = dataset.to_table(filter=where, columns=columns).to_pylist()
    for row in rows:
        row["geom"] = shapely.make_valid(project(TO_M, shapely.from_wkb(row.pop("geometry"))))
        row["name"] = (row.pop("names", None) or {}).get("primary")
    return rows


def rounded(geom):
    return shapely.set_precision(project(TO_DEG, geom), 0.00001)


def write(name: str, features: list[tuple[object, dict]]) -> None:
    out = []
    for geom, props in features:
        geom = rounded(geom)
        if geom.is_empty:
            continue
        # set_precision keeps float noise, so round once more when serialising.
        g = json.loads(json.dumps(mapping(geom)), parse_float=lambda x: round(float(x), 5))
        out.append({"type": "Feature", "properties": {k: v for k, v in props.items() if v}, "geometry": g})
    path = OUT / f"{name}.geojson"
    path.write_text(json.dumps({"type": "FeatureCollection", "features": out},
                               separators=(",", ":"), ensure_ascii=False))
    print(f"{name:10} {len(out):6} features {path.stat().st_size / 1024:8.0f} KB")


def polygons(rows, tolerance, min_area=0):
    merged = unary_union([r["geom"].buffer(0) for r in rows if r["geom"].area > 0])
    merged = merged.intersection(CLIP).simplify(tolerance)
    parts = getattr(merged, "geoms", [merged])
    return [(p, {}) for p in parts if p.geom_type == "Polygon" and p.area > min_area]


ROAD_RANK = {
    "motorway": "major", "trunk": "major", "primary": "major", "secondary": "major",
    "tertiary": "street", "residential": "street", "unclassified": "street",
    "living_street": "street", "pedestrian": "street",
    "footway": "path", "path": "path", "steps": "path", "cycleway": "path",
}
# Multipliers on length: prefer quiet, purpose-built walking space over arterials.
WALK_COST = {
    "pedestrian": 0.9, "footway": 0.95, "living_street": 0.95, "path": 1.0, "residential": 1.0,
    "unclassified": 1.1, "service": 1.2, "tertiary": 1.15, "secondary": 1.3, "primary": 1.4,
    "steps": 1.6, "cycleway": 1.6, "track": 1.2,
}


def walkable(row) -> bool:
    if row["subtype"] != "road" or row["class"] not in WALK_COST:
        return False
    for rule in row.get("access_restrictions") or []:
        when = rule.get("when") or {}
        modes = when.get("mode")
        conditional = any(when.get(k) for k in ("during", "using", "recognized", "vehicle", "heading"))
        if rule["access_type"] == "denied" and not conditional and (not modes or "foot" in modes):
            return False
    return True


def build_graph(segments):
    graph, xy = defaultdict(list), {}
    for row in segments:
        if not walkable(row):
            continue
        line = row["geom"]
        if line.geom_type != "LineString":
            continue
        nodes = sorted(row["connectors"], key=lambda c: c["at"])
        for a, b in zip(nodes, nodes[1:]):
            part = substring(line, a["at"], b["at"], normalized=True)
            if part.length == 0:
                continue
            ia, ib = a["connector_id"], b["connector_id"]
            coords = list(part.coords)
            xy[ia], xy[ib] = coords[0], coords[-1]
            cost = part.length * WALK_COST[row["class"]]
            steps = row["class"] == "steps"
            graph[ia].append((ib, cost, coords, steps))
            graph[ib].append((ia, cost, coords[::-1], steps))
    # Drop islands that cannot reach the main network.
    seen, best = set(), set()
    for start in graph:
        if start in seen:
            continue
        stack, component = [start], {start}
        while stack:
            for nxt, *_ in graph[stack.pop()]:
                if nxt not in component:
                    component.add(nxt)
                    stack.append(nxt)
        seen |= component
        best = max(best, component, key=len)
    return graph, {k: v for k, v in xy.items() if k in best}


def shortest(graph, start, goal):
    queue, dist, back = [(0, start)], {start: 0}, {}
    while queue:
        d, node = heapq.heappop(queue)
        if node == goal:
            break
        if d > dist[node]:
            continue
        for nxt, cost, coords, steps in graph[node]:
            if d + cost < dist.get(nxt, math.inf):
                dist[nxt] = d + cost
                back[nxt] = (node, coords, steps)
                heapq.heappush(queue, (d + cost, nxt))
    coords, flights, was_steps = [], 0, False
    node, legs = goal, []
    while node != start:
        prev, part, steps = back[node]
        legs.append((part, steps))
        node = prev
    for part, steps in reversed(legs):
        coords.extend(part if not coords else part[1:])
        flights += steps and not was_steps
        was_steps = steps
    return coords, flights


def build_paths(segments) -> dict:
    graph, xy = build_graph(segments)
    ids = list(xy)
    tree = shapely.STRtree([Point(xy[i]) for i in ids])
    quests = json.loads(STOPS.read_text())
    result = {}
    for quest, stops in quests.items():
        legs = []
        nearest = []
        for stop in stops:
            # Some markers sit on a roof or in a courtyard; route to the street entrance.
            at = stop.get("access", stop)
            p = Point(TO_M(at["lng"], at["lat"]))
            node = ids[tree.nearest(p)]
            nearest.append(node)
            print(f"  {stop['id']:22} {p.distance(Point(xy[node])):5.0f} m from the walking network")
        for a, b, sa, sb in zip(nearest, nearest[1:], stops, stops[1:]):
            coords, flights = shortest(graph, a, b)
            line = LineString(coords)
            path = [[round(x, 5), round(y, 5)] for x, y in project(TO_DEG, line.simplify(1.5)).coords]
            legs.append({"from": sa["id"], "to": sb["id"], "metres": round(line.length),
                         "stairs": flights, "path": path})
        result[quest] = legs
        print(quest, sum(l["metres"] for l in legs), "m", [(l["metres"], l["stairs"]) for l in legs])
    return result


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(len(THEMES)) as pool:
        data = dict(zip(THEMES, pool.map(load, THEMES)))

    PATHS.write_text(json.dumps(build_paths(data["segment"]), separators=(",", ":")) + "\n")
    if "--routes-only" in sys.argv:
        return

    # The Binnenalster is mapped as a reservoir, so that class has to stay in.
    skip = {"wastewater", "swimming_pool", "waterfall", "cape", "drain"}
    water = [r for r in data["water"] if r["class"] not in skip and not (r.get("level") or 0) < 0]
    write("water", polygons(water, 1.0, 60))

    green_use = {"park", "grass", "garden", "cemetery", "village_green", "meadow", "flowerbed"}
    green = [r for r in data["land_use"] if r["class"] in green_use]
    green += [r for r in data["land"] if r["class"] in {"wood", "forest", "scrub", "grass", "grassland"}]
    write("green", polygons(green, 2.0, 250))

    piers = [r for r in data["infrastructure"] if r["class"] in {"pier", "quay"}]
    write("piers", polygons([{**r, "geom": r["geom"] if r["geom"].area else r["geom"].buffer(1.5)}
                             for r in piers if r["geom"].geom_type != "Point"], 0.5))

    anchors = shapely.STRtree([Point(TO_M(s["lng"], s["lat"])) for q in json.loads(STOPS.read_text()).values() for s in q])
    anchor_ids = [s["id"] for q in json.loads(STOPS.read_text()).values() for s in q]
    buildings, landmarks = [], []
    for r in data["building"]:
        if r["geom"].area < 40 or r.get("is_underground"):
            continue
        geom = r["geom"].intersection(CLIP).simplify(0.8)
        if geom.is_empty:
            continue
        hit = [i for i in anchors.query(geom, "dwithin", 6)]
        if hit and r["geom"].area > 120:
            landmarks.append((geom, {"stop": anchor_ids[hit[0]]}))
        else:
            buildings.append((geom, {}))
    write("buildings", buildings)
    write("landmarks", landmarks)

    roads = defaultdict(list)
    for r in data["segment"]:
        rank = ROAD_RANK.get(r["class"])
        tunnel = any((x.get("value") or 0) < 0 for x in r.get("level_rules") or [])
        if r["subtype"] == "road" and rank and not (tunnel and rank != "path"):
            if tunnel:
                continue
            roads[(rank, r["name"] if rank != "path" else None)].append(r["geom"])
    features = []
    for (rank, name), lines in roads.items():
        merged = shapely.line_merge(unary_union(lines)).intersection(CLIP).simplify(1.0)
        features.append((merged, {"rank": rank, "name": name}))
    write("roads", features)

    rail = [r["geom"] for r in data["segment"] if r["subtype"] == "rail"
            and r["class"] in {"standard_gauge", "subway", "light_rail"}
            and not any((x.get("value") or 0) < 0 for x in r.get("level_rules") or [])]
    write("rail", [(shapely.line_merge(unary_union(rail)).intersection(CLIP).simplify(1.0), {})])


if __name__ == "__main__":
    main()
