"""Generate PLACEHOLDER product imagery from src/data/products.json.

For each product:
  public/spins/<slug>/001.webp .. 048.webp        turntable (default color)
  public/products/<slug>/<color>-front.webp       per-color front shot
  public/products/<slug>/<color>-back.webp        per-color back shot

These are flat silhouettes rotating about the vertical axis, only so every page and the
scroll-scrub component have something to show. Drop real renders/photos at the same
paths and nothing else changes. Usage: npm run frames  [slug ...]
"""
import json, math, os, sys
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FRAMES, SPIN_SIZE, SHOT_SIZE, SS = 48, 640, 800, 2

# Left-half outlines in a 0..100 box (x=50 is the centre line), top to bottom; mirrored.
SHAPES = {
    "tee": dict(half=[(40, 14), (30, 16), (14, 22), (8, 40), (20, 44), (24, 40), (24, 84), (50, 85)], neck=(42, 58, 8, 22)),
    "tank": dict(half=[(40, 12), (34, 12), (31, 24), (25, 36), (25, 84), (50, 85)], neck=(40, 60, 4, 30)),
    "crop": dict(half=[(40, 20), (34, 20), (31, 30), (27, 40), (27, 62), (50, 63)], neck=(40, 60, 12, 34)),
    "longsleeve": dict(half=[(40, 14), (30, 16), (16, 24), (7, 72), (15, 74), (22, 44), (24, 84), (50, 85)], neck=(42, 58, 8, 22)),
    "hoodie": dict(half=[(38, 12), (30, 14), (15, 22), (6, 74), (15, 77), (21, 46), (22, 86), (50, 87)], hood=True, pocket=True),
    "jacket": dict(half=[(38, 10), (30, 12), (25, 17), (13, 25), (5, 74), (12, 77), (18, 46), (21, 52), (21, 86), (50, 88)], hood=True, zip=True),
    "bra": dict(half=[(38, 14), (35, 16), (30, 40), (26, 48), (28, 60), (50, 62)], straps=True),
    "shorts": dict(half=[(30, 22), (25, 24), (18, 70), (46, 74), (50, 50)], belt=24),
    "bike": dict(half=[(32, 18), (30, 21), (28, 64), (47, 66), (50, 42)], belt=19),
    "joggers": dict(half=[(32, 8), (30, 12), (25, 50), (29, 90), (44, 92), (47, 40), (50, 38)], belt=10, cuffs=True),
    "leggings": dict(half=[(34, 8), (32, 26), (30, 60), (34, 94), (46, 94), (50, 40)], belt=11),
    "flare": dict(half=[(34, 8), (32, 26), (32, 64), (25, 95), (45, 95), (48, 44), (50, 40)], belt=11),
    "cap": dict(half=[(30, 44), (32, 30), (40, 24), (50, 23)], brim=True),
    "beanie": dict(half=[(29, 62), (30, 42), (35, 30), (43, 25), (50, 24)], cuff=True),
    "duffle": dict(half=[(18, 42), (14, 48), (14, 74), (18, 78), (50, 79)], handles=True),
    "backpack": dict(half=[(36, 14), (28, 18), (25, 26), (24, 84), (28, 88), (50, 89)], pack=True),
    "socks": dict(socks=True),
}


def rgb(hexs):
    h = hexs.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def lift(c):
    # Near-black garments would vanish on the black site: lift to a readable charcoal.
    return tuple(max(26, v) for v in c)


def draw(shape, color_hex, theta, size):
    c, s = math.cos(theta), math.sin(theta)
    wf = 0.30 + 0.70 * abs(c)  # apparent width while turning
    front = c > 0.15
    W = size * SS
    img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    base = lift(rgb(color_hex))
    light = sum(base) / 3 > 140
    detail = tuple(int(v * 0.62) for v in base) if light else tuple(min(255, v + 34) for v in base)
    dark = tuple(int(v * 0.55) for v in base)

    def X(x):
        return W * (0.5 + (x - 50) / 100 * 0.78 * wf)

    def Y(y):
        return W * (0.08 + y / 100 * 0.80)

    def body(half):
        return [(X(x), Y(y)) for x, y in half] + [(X(100 - x), Y(y)) for x, y in reversed(half)]

    if shape.get("socks"):
        for off in (-14, 14):
            sock = [(40 + off, 20), (60 + off, 20), (60 + off, 70), (66 + off, 80), (62 + off, 90), (44 + off, 90), (40 + off, 82)]
            d.polygon([(X(x), Y(y)) for x, y in sock], fill=base + (255,))
            d.rectangle([X(40 + off), Y(20), X(60 + off), Y(28)], fill=detail + (255,))
    else:
        d.polygon(body(shape["half"]), fill=base + (255,))

    # Fabric lighting: a soft vertical highlight that drifts as the piece turns.
    mask = img.split()[3]
    shade_l = Image.new("L", (W, W), 0)
    sd = ImageDraw.Draw(shade_l)
    for i in range(0, W, 4):
        t = i / W
        v = int(255 * max(0, 1 - abs(t - (0.5 + 0.25 * s)) * 2.4))
        sd.rectangle([i, 0, i + 4, W], fill=v)
    hi = Image.new("RGBA", (W, W), (190, 196, 204, 0))
    hi.putalpha(Image.composite(shade_l.point(lambda v: int(v * (0.18 if light else 0.30))), Image.new("L", (W, W), 0), mask))
    img = Image.alpha_composite(img, hi)
    d = ImageDraw.Draw(img)
    lw = max(2, int(4 * SS * max(abs(c), 0.3)))

    if shape.get("hood"):
        r = 9 * wf
        d.ellipse([X(50 - r * 1.5), Y(1), X(50 + r * 1.5), Y(16)], fill=dark + (255,) if front else base + (255,))
    if shape.get("zip") and front:
        d.line([(X(50), Y(14)), (X(50), Y(88))], fill=detail + (255,), width=lw)
    if shape.get("pocket") and front:
        d.polygon([(X(36), Y(62)), (X(64), Y(62)), (X(68), Y(80)), (X(32), Y(80))], outline=detail + (255,), width=lw)
    if shape.get("neck") and front:
        x0, x1, y0, y1 = shape["neck"]
        d.arc([X(x0), Y(y0), X(x1), Y(y1)], 0, 180, fill=dark + (255,), width=lw + 2)
    if shape.get("straps"):
        d.line([(X(36), Y(14)), (X(40), Y(2))], fill=base + (255,), width=lw * 2)
        d.line([(X(64), Y(14)), (X(60), Y(2))], fill=base + (255,), width=lw * 2)
        if front:
            d.line([(X(30), Y(50)), (X(70), Y(50))], fill=detail + (255,), width=lw)
    if "belt" in shape:
        y = shape["belt"]
        d.line([(X(31), Y(y)), (X(69), Y(y))], fill=detail + (255,), width=lw * 2)
    if shape.get("cuffs"):
        for x0, x1 in ((29, 44), (56, 71)):
            d.line([(X(x0), Y(89)), (X(x1), Y(89))], fill=detail + (255,), width=lw * 2)
    if shape.get("brim"):
        d.ellipse([X(22), Y(40), X(78), Y(54)], fill=dark + (255,))
    if shape.get("cuff"):
        d.rectangle([X(29), Y(50), X(71), Y(62)], fill=detail + (255,))
    if shape.get("handles"):
        d.arc([X(32), Y(22), X(68), Y(60)], 180, 360, fill=detail + (255,), width=lw * 2)
        if front:
            d.line([(X(18), Y(52)), (X(82), Y(52))], fill=detail + (255,), width=lw)
    if shape.get("pack"):
        d.arc([X(40), Y(4), X(60), Y(20)], 180, 360, fill=detail + (255,), width=lw * 2)
        if front:
            d.rounded_rectangle([X(34), Y(52), X(66), Y(80)], radius=int(8 * SS), outline=detail + (255,), width=lw)

    img = img.filter(ImageFilter.GaussianBlur(0.6 * SS))
    return img.resize((size, size), Image.LANCZOS)


def main():
    products = json.load(open(os.path.join(ROOT, "src", "data", "products.json")))
    only = set(sys.argv[1:])
    for p in products:
        if only and p["slug"] not in only:
            continue
        shape = SHAPES[p["type"]]
        spin = os.path.join(ROOT, "public", p["spin"].lstrip("/"))
        os.makedirs(spin, exist_ok=True)
        for i in range(p.get("frames", FRAMES)):
            draw(shape, p["colors"][0]["hex"], 2 * math.pi * i / p.get("frames", FRAMES), SPIN_SIZE).save(
                os.path.join(spin, f"{i + 1:03d}.webp"), "WEBP", quality=70, method=4
            )
        shots = os.path.join(ROOT, "public", "products", p["slug"])
        os.makedirs(shots, exist_ok=True)
        for col in p["colors"]:
            for view, th in (("front", 0.0), ("back", math.pi)):
                draw(shape, col["hex"], th, SHOT_SIZE).save(os.path.join(shots, f"{col['slug']}-{view}.webp"), "WEBP", quality=74, method=4)
        print("ok", p["slug"])


if __name__ == "__main__":
    main()
