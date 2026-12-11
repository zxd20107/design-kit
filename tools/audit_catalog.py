"""Recount the gallery and verify local previews. Run from any directory."""
import base64
import hashlib
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

DOCS = Path(__file__).resolve().parents[1] / "docs"


def main():
    catalog = json.loads((DOCS / "catalog.json").read_text())
    records = catalog["records"]
    assert len({r["id"] for r in records}) == len(records), "duplicate asset ID"
    packs = {}
    local = Counter()
    previews = Counter()
    for record in records:
        ident, preview = record["id"], record["preview"]
        assert urlsplit(record["url"]).scheme in {"https", "http"}, ident
        kind = preview["type"]
        previews[kind] += 1
        if kind == "pack":
            path = DOCS / preview["pack"]
            if path not in packs:
                packs[path] = json.loads(path.read_text())
            entry = packs[path]["images"][preview["asset"]]
            assert entry["upstream_blob"] == record["upstream_blob"], ident
            data = base64.b64decode(entry["data_uri"].split(",", 1)[1], validate=True)
        elif kind == "local-file":
            data = (DOCS / preview["url"]).read_bytes()
            if preview["url"].endswith(".svg") and record["id"].startswith("R3-C4-"):
                match = re.search(rb"data:image/png;base64,([a-zA-Z0-9+/=]+)", data)
                assert match, ident
                data = base64.b64decode(match[1], validate=True)
        elif kind in {"related", "upstream"}:
            assert urlsplit(preview["url"]).scheme == "https", ident
            continue
        elif kind == "schematic":
            assert preview["variant"], ident
            continue
        else:
            raise ValueError(f"{ident}: unknown preview type {kind}")
        blob = hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
        assert blob == record["upstream_blob"], f"{ident}: unexpected original image bytes"
        local[record["creator"]] += 1
    summary = dict(total=len(records), modern=sum(r["collection"] == "modern" for r in records),
                   withOriginal=len(records) - previews["schematic"], schematic=previews["schematic"],
                   localTotal=sum(local.values()))
    for key, value in summary.items():
        assert catalog["summary"][key] == value, key
    print(json.dumps(dict(**summary, creators=len({r["creator"] for r in records}),
                          previews=previews, local_by_creator=local,
                          demo_links=sum(r["kind"] == "demo" for r in records),
                          verified_upstream_tasks=sum(r.get("interaction_verified") is True for r in records),
                          motion_links=sum(bool(r.get("motion_url")) for r in records)),
                     ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
