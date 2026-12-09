"""Vectorize the REAL FORME logo raster into SVGs (no redrawing: the outlines are traced
from the supplied file's own pixels, so the F mark is exactly the logo's F).

usage:  python3 scripts/vectorize-logo.py brand/forme-logo.png

Input: white logo on black (or black on white; auto-detected). The logo is split into
horizontal bands separated by empty rows:
  band 1 -> public/brand/forme-mark.svg      (the italic F mark)
  band 2 -> public/brand/forme-wordmark.svg  (FORME)
  all    -> public/brand/forme-logo.svg      (full lockup incl. ATHLETIC APPAREL)
Also writes src/app/icon.svg (favicon from the mark) and public/brand/forme-logo.png
(used by the OG image). Requires: potrace, Pillow.
"""
import os, re, subprocess, sys, tempfile
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "brand")
UPSCALE = 4  # trace at 4x for smooth curves


def load_mask(path):
    im = Image.open(path).convert("L")
    # Foreground = the minority tone. Logo on black -> foreground is light.
    hist = im.histogram()
    dark = sum(hist[:128])
    if dark < sum(hist[128:]):
        im = ImageOps.invert(im)
    return im  # light foreground on dark


def bands(im, thresh=128, min_gap=None):
    w, h = im.size
    px = im.load()
    rows = [any(px[x, y] > thresh for x in range(0, w, 2)) for y in range(h)]
    min_gap = min_gap or max(4, h // 100)
    out, start, gap = [], None, 0
    for y, on in enumerate(rows + [False] * (min_gap + 1)):
        if on:
            if start is None:
                start = y
            gap = 0
        elif start is not None:
            gap += 1
            if gap > min_gap:
                out.append((start, y - gap + 1))
                start, gap = None, 0
    return out


def trace(im, box, dest, fill="#ffffff"):
    crop = im.crop(box)
    crop = crop.resize((crop.width * UPSCALE, crop.height * UPSCALE), Image.LANCZOS)
    # potrace traces black pixels: invert so the logo is black on white, 1-bit.
    bw = ImageOps.invert(crop).point(lambda v: 0 if v < 128 else 255, "1")
    with tempfile.NamedTemporaryFile(suffix=".bmp", delete=False) as f:
        bw.save(f.name)
        subprocess.run(
            ["potrace", f.name, "-s", "--tight", "-t", "4", "-a", "1.0", "-O", "0.2",
             "--color", fill, "-o", dest],
            check=True,
        )
    os.unlink(f.name)
    # Clean header: drop potrace metadata/comment, keep viewBox, make width/height responsive.
    svg = open(dest).read()
    svg = re.sub(r"<\?xml.*?\?>\s*", "", svg)
    svg = re.sub(r"<!DOCTYPE.*?>\s*", "", svg, flags=re.S)
    svg = re.sub(r"<metadata>.*?</metadata>\s*", "", svg, flags=re.S)
    svg = re.sub(r'\swidth="[^"]*"\s+height="[^"]*"', "", svg, count=1)
    open(dest, "w").write(svg.strip() + "\n")
    print("wrote", os.path.relpath(dest, ROOT), re.search(r'viewBox="([^"]+)"', svg).group(1))


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]
    im = load_mask(src)
    b = bands(im)
    if len(b) < 2:
        sys.exit(f"expected >=2 horizontal bands (mark, wordmark...), found {len(b)}: {b}")
    os.makedirs(OUT, exist_ok=True)
    w = im.width
    pad = 2

    def hbox(y0, y1):
        # horizontal extent of this band
        sub = im.crop((0, y0, w, y1)).point(lambda v: 255 if v > 128 else 0)
        x0, _, x1, _ = sub.getbbox()
        return (max(0, x0 - pad), max(0, y0 - pad), min(w, x1 + pad), min(im.height, y1 + pad))

    trace(im, hbox(*b[0]), os.path.join(OUT, "forme-mark.svg"))
    trace(im, hbox(*b[1]), os.path.join(OUT, "forme-wordmark.svg"))
    full = hbox(b[0][0], b[-1][1])
    trace(im, full, os.path.join(OUT, "forme-logo.svg"))

    # Favicon: the mark, white on black square.
    mark = open(os.path.join(OUT, "forme-mark.svg")).read()
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', mark).group(1).split()]
    side = max(vb[2], vb[3]) * 1.35
    inner = re.search(r"<svg[^>]*>(.*)</svg>", mark, re.S).group(1)
    icon = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {side:.0f} {side:.0f}">'
            f'<rect width="100%" height="100%" rx="{side*0.18:.0f}" fill="#050505"/>'
            f'<g transform="translate({(side-vb[2])/2:.1f} {(side-vb[3])/2:.1f})">{inner}</g></svg>\n')
    open(os.path.join(ROOT, "src", "app", "icon.svg"), "w").write(icon)
    print("wrote src/app/icon.svg")

    # Raster copy of the original lockup for the OG image (cropped, on black).
    Image.open(src).convert("RGB").crop(full).save(os.path.join(OUT, "forme-logo.png"))
    print("wrote public/brand/forme-logo.png")


if __name__ == "__main__":
    main()
