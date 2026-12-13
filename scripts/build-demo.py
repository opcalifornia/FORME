"""Build the shareable artifact demo (a static, clickable copy of the store) into demo/dist.

  python3 scripts/build-demo.py

demo/template.html is the single-page demo; this inlines the catalog and copies the
product images, lifestyle photos and the jacket spin frames next to it, ready to publish as an artifact.
"""
import json, os, shutil

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "demo", "dist")
KEEP = ["slug", "name", "gender", "category", "subcategory", "collection", "price", "sizes", "colors", "badges", "releasedAt",
        "rank", "featured", "description", "details", "fit", "fitNote", "activities", "fabric", "opaque", "support", "care", "pairsWith"]

ps = json.load(open(os.path.join(ROOT, "src", "data", "products.json")))
shutil.rmtree(OUT, ignore_errors=True)
for p in ps:
    os.makedirs(os.path.join(OUT, "img", p["slug"]), exist_ok=True)
    for c in p["colors"]:
        for v in ("front", "back"):
            shutil.copy(os.path.join(ROOT, "public", "products", p["slug"], f"{c['slug']}-{v}.webp"), os.path.join(OUT, "img", p["slug"]))
shutil.copytree(os.path.join(ROOT, "public", "images", "lifestyle"), os.path.join(OUT, "life"))
os.makedirs(os.path.join(OUT, "spin"))
for i in range(1, 49):
    shutil.copy(os.path.join(ROOT, "public", "spins", "zip-hoodie-jacket", f"{i:03d}.webp"), os.path.join(OUT, "spin"))
cat = json.dumps([{k: p[k] for k in KEEP if k in p} for p in ps], separators=(",", ":"))
tpl = open(os.path.join(ROOT, "demo", "template.html")).read()
open(os.path.join(OUT, "index.html"), "w").write(tpl.replace("__CATALOG__", cat))
print("built", OUT)
