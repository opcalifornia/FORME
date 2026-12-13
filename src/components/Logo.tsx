import fs from "node:fs";
import path from "node:path";

/**
 * Brand logo, rendered from the REAL logo traced by scripts/vectorize-logo.py:
 *   public/brand/forme-mark.svg   the F mark (identical outline to the logo's F)
 *   public/brand/forme-logo.svg   full lockup
 *
 * The traced path is inlined untouched; only its fill is swapped for a subtle
 * graphite gradient (dark ink on the light theme). Until the files exist, a plain "FORME" text label is
 * shown. We deliberately do NOT imitate the F with a font.
 */
type Asset = { inner: string; viewBox: string; ratio: number };

function readSvg(name: string): Asset | null {
  const file = path.join(process.cwd(), "public", "brand", `${name}.svg`);
  if (!fs.existsSync(file)) return null;
  const svg = fs.readFileSync(file, "utf8");
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1];
  const inner = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)?.[1];
  if (!viewBox || !inner) return null;
  const [, , w, h] = viewBox.split(/\s+/).map(Number);
  return { inner, viewBox, ratio: w / h };
}

function Svg({ asset, id, label, className }: { asset: Asset; id: string; label: string; className: string }) {
  const grad = `forme-silver-${id}`;
  // Same geometry, silver gradient fill (the gradient spans the whole mark via userSpaceOnUse).
  const inner = asset.inner.replace(/fill="#?[0-9a-fA-F]{3,6}"/g, `fill="url(#${grad})"`);
  const [x, y, w, h] = asset.viewBox.split(/\s+/).map(Number);
  return (
    <svg role="img" aria-label={label} viewBox={asset.viewBox} className={className} style={{ aspectRatio: asset.ratio }}>
      <defs>
        <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1={x} y1={y} x2={x + w * 0.6} y2={y + h}>
          <stop offset="0" stopColor="#1b1a18" />
          <stop offset="0.55" stopColor="#2c2a27" />
          <stop offset="1" stopColor="#4a4641" />
        </linearGradient>
      </defs>
      <g dangerouslySetInnerHTML={{ __html: inner }} />
    </svg>
  );
}

export function LogoMark({ className = "h-5" }: { className?: string }) {
  const a = readSvg("forme-mark");
  if (a) return <Svg asset={a} id="mark" label="FORME" className={`${className} w-auto`} />;
  return <span className="display text-[0.95rem] tracking-[0.42em] text-chrome">FORME</span>;
}

export function LogoFull({ className = "w-48" }: { className?: string }) {
  const a = readSvg("forme-logo");
  if (a) return <Svg asset={a} id="full" label="FORME Athletic Apparel" className={`${className} h-auto`} />;
  return (
    <span className={`inline-flex flex-col items-center ${className}`} aria-label="FORME Athletic Apparel">
      <span className="display text-3xl tracking-[0.3em] text-chrome">FORME</span>
      <span className="eyebrow mt-3 whitespace-nowrap text-[0.55rem]">Move better. Live more.</span>
    </span>
  );
}
