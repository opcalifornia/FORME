import fs from "node:fs";
import path from "node:path";

/**
 * Brand logo slot.
 *
 * Uses the REAL logo files when present in /public/brand:
 *   forme-mark.svg      the italic F mark (nav, favicon)
 *   forme-logo.svg      F mark + FORME wordmark + ATHLETIC APPAREL (footer, OG)
 * (PNG versions with the same names also work.)
 *
 * Until those exist it renders a plain-text stand-in. It is NOT a redraw of the
 * logo. Drop the files in and every usage updates. See /brand/README.md.
 */
function findAsset(name: string): string | null {
  for (const ext of ["svg", "png", "webp"]) {
    const rel = `/brand/${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
  }
  return null;
}

export function LogoMark({ className = "h-6" }: { className?: string }) {
  const src = findAsset("forme-mark");
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="FORME" className={`${className} w-auto`} />;
  }
  return (
    <span className={`display metal-soft inline-flex items-center text-lg italic ${className}`} aria-label="FORME">
      F
    </span>
  );
}

export function LogoFull({ className = "w-48" }: { className?: string }) {
  const src = findAsset("forme-logo");
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="FORME Athletic Apparel" className={`${className} h-auto`} />;
  }
  return (
    <span className={`inline-flex flex-col items-center ${className}`} aria-label="FORME Athletic Apparel">
      <span className="display metal-soft text-3xl tracking-[0.3em]">FORME</span>
      <span className="eyebrow mt-2 text-[0.55rem]">Athletic Apparel</span>
    </span>
  );
}
