import { activityLabel, type Product } from "@/lib/products";

/** Fabric & fit at a glance: the info shoppers check before buying (and returning). */
export function FabricSpecs({ product: p }: { product: Product }) {
  const rows: [string, string][] = [
    ["Fabric", p.fabric.name],
    ["Feel", p.fabric.feel],
    ["Weight", p.fabric.weight],
    ["Stretch", p.fabric.stretch],
    ["Fit", p.fit],
    ...(p.support ? ([["Support", p.support]] as [string, string][]) : []),
  ];
  return (
    <section aria-labelledby="specs-h" className="mt-10">
      <h2 id="specs-h" className="eyebrow">Fabric &amp; fit</h2>
      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-3">
        {rows.map(([k, v], i) => (
          // odd count: last cell stretches so the grid has no empty hole (works for 2 and 3 columns with 5 cells)
          <div key={k} className={`bg-ink p-4 ${rows.length % 2 && i === rows.length - 1 ? "col-span-2" : ""}`}>
            <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-ash">{k}</dt>
            <dd className="mt-1.5 text-sm text-chrome">{v}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Good for">
        {p.activities.map((a) => (
          <li key={a} className="rounded-full px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] text-silver ring-1 ring-inset ring-white/15">
            {activityLabel[a]}
          </li>
        ))}
        {p.opaque && (
          <li className="rounded-full bg-chrome/10 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] text-chrome ring-1 ring-inset ring-chrome/30">
            Squat-proof
          </li>
        )}
      </ul>
      <p className="mt-4 text-xs text-ash">{p.fabric.composition}</p>
    </section>
  );
}
