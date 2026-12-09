"""PLACEHOLDER macro fabric textures for the detail section. Replace with real macro photos
(same filenames) when available."""
import math, os, random
from PIL import Image, ImageDraw, ImageFilter, ImageChops

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUT, exist_ok=True)
random.seed(7)

def lighting(W, H, cx, cy, strength):
    g = Image.new("L", (W, H))
    px = g.load()
    for y in range(0, H, 4):
        for x in range(0, W, 4):
            d = math.hypot((x - cx) / W, (y - cy) / H)
            v = int(255 * max(0, 1 - d * 1.5) * strength)
            for yy in range(y, min(y + 4, H)):
                for xx in range(x, min(x + 4, W)):
                    px[xx, yy] = v
    return g.filter(ImageFilter.GaussianBlur(30))

def mesh(W=1400, H=1400, pitch=34):
    base = Image.new("L", (W, H), 28)
    d = ImageDraw.Draw(base)
    for row in range(-1, H // int(pitch * 0.86) + 2):
        y = row * pitch * 0.86
        off = (pitch / 2) if row % 2 else 0
        for col in range(-1, W // pitch + 2):
            x = col * pitch + off + random.uniform(-1.2, 1.2)
            r = pitch * 0.30
            d.ellipse([x - r, y - r * 0.85, x + r, y + r * 0.85], fill=6)
            d.arc([x - r - 2, y - r * 0.85 - 2, x + r + 2, y + r * 0.85 + 2], 200, 340, fill=70, width=2)
    base = base.filter(ImageFilter.GaussianBlur(1.1))
    noise = Image.effect_noise((W, H), 18).filter(ImageFilter.GaussianBlur(0.6))
    base = ImageChops.add(base, noise.point(lambda v: v // 6), 1, -20)
    lit = lighting(W, H, W * 0.35, H * 0.3, 0.55)
    base = ImageChops.add(base, lit.point(lambda v: v // 3))
    return base.convert("RGB")

def knit(W=1400, H=1400):
    base = Image.new("L", (W, H), 22)
    d = ImageDraw.Draw(base)
    for x in range(0, W, 9):
        for y in range(0, H, 12):
            j = random.uniform(-0.6, 0.6)
            d.line([(x + j, y), (x + 4 + j, y + 10)], fill=58, width=3)
            d.line([(x + 8 + j, y), (x + 4 + j, y + 10)], fill=44, width=3)
    base = base.filter(ImageFilter.GaussianBlur(0.9))
    lit = lighting(W, H, W * 0.7, H * 0.25, 0.6)
    return ImageChops.add(base, lit.point(lambda v: v // 3)).convert("RGB")

mesh().save(os.path.join(OUT, "detail-mesh.webp"), quality=70)
knit().save(os.path.join(OUT, "detail-knit.webp"), quality=70)
print("ok")
