"""Generate PLACEHOLDER turntable frames: public/spins/<slug>/001.webp .. 048.webp

These are fake silhouettes rotating about the vertical axis (x-scale + shading), only so the
scroll-scrub component has something to drive. Replace each folder with real renders
(48 frames, same names, transparent or black background) and nothing else changes.
"""
import math, os
from PIL import Image, ImageDraw, ImageFilter

FRAMES, SIZE, SS = 48, 720, 2
ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "spins")

# Polygons in a 0..100 box, symmetric about x=50, listed for the left half top->bottom (mirrored).
SHAPES = {
    "zip-hoodie-jacket": dict(half=[(38,8),(30,10),(26,16),(14,24),(6,60),(11,62),(18,44),(21,50),(21,86),(50,88)], hood=True, zip=True),
    "performance-tee":   dict(half=[(40,14),(30,16),(14,22),(8,40),(20,44),(24,40),(24,84),(50,85)], neck=True),
    "training-shorts":   dict(half=[(30,22),(24,24),(18,70),(46,74),(50,50)], belt=True),
    "high-rise-leggings":dict(half=[(34,8),(32,26),(30,60),(34,94),(46,94),(50,40)], belt=True),
    "sports-bra":        dict(half=[(38,10),(34,14),(30,40),(26,48),(28,60),(50,62)], straps=True),
    "cap":               dict(half=[(30,40),(32,28),(40,22),(50,21)], brim=True),
}

def shade(c, k):
    return tuple(max(0, min(255, int(v * k))) for v in c)

def draw_frame(shape, theta):
    c, s = math.cos(theta), math.sin(theta)
    wf = 0.30 + 0.70 * abs(c)           # apparent width
    W = SIZE * SS
    img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    half = shape["half"]
    def X(x): return W * (0.5 + (x - 50) / 100 * 0.78 * wf)
    def Y(y): return W * (0.08 + y / 100 * 0.80)
    pts = [(X(x), Y(y)) for x, y in half] + [(X(100 - x), Y(y)) for x, y in reversed(half)]
    base = (26, 27, 29)
    d.polygon(pts, fill=base + (255,))
    # fabric gradient: darker toward the edges, lit from the side
    shade_layer = Image.new("L", (W, W), 0)
    sd = ImageDraw.Draw(shade_layer)
    for i in range(0, W, 4):
        t = i / W
        v = int(255 * max(0, 1 - abs(t - (0.5 + 0.25 * s)) * 2.4))
        sd.rectangle([i, 0, i + 4, W], fill=v)
    hi = Image.new("RGBA", (W, W), (150, 156, 164, 0))
    hi.putalpha(shade_layer.point(lambda v: int(v * 0.30)))
    mask = img.split()[3]
    hi.putalpha(Image.composite(hi.split()[3], Image.new("L", (W, W), 0), mask))
    img = Image.alpha_composite(img, hi)
    d = ImageDraw.Draw(img)
    cx = W * (0.5 - 0.30 * wf * s * 0.0)
    front = c > 0.15
    if shape.get("zip") and front:
        x = X(50) - c * 0  # zipper centered on the body
        d.line([(x, Y(14)), (x, Y(88))], fill=(122, 128, 136, 255), width=int(5 * SS * abs(c)) + 2)
    if shape.get("hood"):
        r = W * 0.075 * wf
        d.ellipse([X(50) - r * 1.5, Y(3), X(50) + r * 1.5, Y(14)], fill=(20, 21, 23, 255))
    if shape.get("neck") and front:
        d.arc([X(42), Y(8), X(58), Y(22)], 0, 180, fill=(14, 14, 16, 255), width=6 * SS)
    if shape.get("belt"):
        d.line([(X(30), Y(24 if "shorts" in str(half) else 10)), (X(70), Y(24 if "shorts" in str(half) else 10))],
               fill=(40, 41, 44, 255), width=5 * SS)
    if shape.get("brim"):
        d.ellipse([X(24), Y(40), X(76), Y(54)], fill=(18, 19, 21, 255))
    # soft edge
    img = img.filter(ImageFilter.GaussianBlur(0.6 * SS))
    return img.resize((SIZE, SIZE), Image.LANCZOS)

for slug, shape in SHAPES.items():
    out = os.path.join(ROOT, slug)
    os.makedirs(out, exist_ok=True)
    for i in range(FRAMES):
        draw_frame(shape, 2 * math.pi * i / FRAMES).save(
            os.path.join(out, f"{i+1:03d}.webp"), "WEBP", quality=72, method=4)
    print("wrote", slug)
