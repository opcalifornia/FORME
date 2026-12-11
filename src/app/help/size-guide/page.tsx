import type { Metadata } from "next";
import { charts } from "@/lib/sizing";

export const metadata: Metadata = { title: "Size Guide", description: "FORME size charts for men's and women's tops, bottoms and bras.", alternates: { canonical: "/help/size-guide" } };

export default function SizeGuidePage() {
  return (
    <>
      <h1 className="display metal text-3xl sm:text-5xl">Size Guide</h1>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ash">Body measurements in inches (centimeters in brackets). Between sizes? Size up for a relaxed feel, down for more compression. Every product page also has <strong className="text-chrome">Find My Size</strong>.</p>
      <div className="mt-10 grid gap-12 xl:grid-cols-2">
        {Object.values(charts).map((c) => (
          <section key={c.id} aria-labelledby={`sg-${c.id}`}>
            <h2 id={`sg-${c.id}`} className="text-base text-chrome">{c.title}</h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead className="eyebrow">
                <tr>
                  <th scope="col" className="pb-3 font-normal">Size</th>
                  {c.columns.map((col) => <th key={col} scope="col" className="pb-3 font-normal">{col}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {c.rows.map((r) => (
                  <tr key={r.size} className="text-chrome/90">
                    <th scope="row" className="py-3 font-medium">{r.size}</th>
                    {r.ranges.map(([lo, hi], i) => (
                      <td key={i} className="whitespace-nowrap py-3 tabular-nums">
                        {lo}–{hi} <span className="text-ash">({Math.round(lo * 2.54)}–{Math.round(hi * 2.54)})</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <section className="mt-14 max-w-2xl space-y-2 text-sm text-ash" aria-labelledby="htm">
        <h2 id="htm" className="text-base text-chrome">How to measure</h2>
        <p><strong className="text-chrome/90">Chest / bust:</strong> around the fullest part, tape level under the arms.</p>
        <p><strong className="text-chrome/90">Underbust:</strong> directly under the bust, snug but not tight.</p>
        <p><strong className="text-chrome/90">Waist:</strong> around your natural waist, the narrowest part of the torso.</p>
        <p><strong className="text-chrome/90">Hip:</strong> around the fullest part of the hips, feet together.</p>
      </section>
    </>
  );
}
