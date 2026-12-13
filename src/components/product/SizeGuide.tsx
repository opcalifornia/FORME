"use client";

import { useId, useState } from "react";
import { Dialog } from "@/components/Dialog";
import { CloseIcon } from "@/components/Icons";
import type { Product } from "@/lib/products";
import { recommendSize, toCm, type Chart, type FitPref } from "@/lib/sizing";

export function SizeGuide({ product, chart, onPick }: { product: Product; chart: Chart; onPick: (size: string) => void }) {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [value, setValue] = useState("");
  const [pref, setPref] = useState<FitPref>("true");
  const id = useId();

  const inches = unit === "in" ? parseFloat(value) : parseFloat(value) / 2.54;
  const rec = value ? recommendSize(chart, inches, pref, product.sizes) : null;
  const fmt = ([lo, hi]: [number, number]) => (unit === "in" ? `${lo}–${hi}` : `${toCm(lo)}–${toCm(hi)}`);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="text-xs text-chrome underline underline-offset-4 hover:text-chrome">
        Size guide
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} label="Size guide" side="right">
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-black/10 px-5">
            <h2 className="eyebrow text-chrome">Size guide</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close size guide" className="grid h-10 w-10 place-items-center rounded-full hover:bg-black/5">
              <CloseIcon />
            </button>
          </div>

          <div className="flex-1 space-y-10 overflow-y-auto p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-chrome">{chart.title}</p>
              <div role="group" aria-label="Units" className="flex rounded-full p-0.5 ring-1 ring-inset ring-black/15">
                {(["in", "cm"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => {
                      // convert the typed value so the recommendation doesn't jump
                      const n = parseFloat(value);
                      if (Number.isFinite(n) && u !== unit) setValue(String(u === "cm" ? Math.round(n * 2.54) : Math.round((n / 2.54) * 2) / 2));
                      setUnit(u);
                    }}
                    className={`rounded-full px-3 py-1 text-xs uppercase ${unit === u ? "bg-chrome text-ink" : "text-ash"}`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            {/* Find my size */}
            <section aria-labelledby={`${id}-find`} className="rounded-sm bg-black/[0.03] p-5 ring-1 ring-inset ring-black/10">
              <h3 id={`${id}-find`} className="eyebrow text-chrome">Find my size</h3>
              <label className="mt-4 block text-xs text-ash" htmlFor={`${id}-m`}>
                Your {chart.key.toLowerCase()} ({unit})
              </label>
              <input
                id={`${id}-m`}
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value.replace(/[^\d.]/g, ""))}
                placeholder={unit === "in" ? "e.g. 39" : "e.g. 99"}
                className="mt-2 w-full rounded-lg bg-black/[0.04] px-4 py-3 text-sm ring-1 ring-inset ring-black/10 focus:outline-none focus:ring-black/40"
              />
              <fieldset className="mt-4">
                <legend className="text-xs text-ash">How do you like it to fit?</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["snug", "true", "relaxed"] as const).map((f) => (
                    <label key={f} className="cursor-pointer">
                      <input type="radio" name={`${id}-pref`} className="peer sr-only" checked={pref === f} onChange={() => setPref(f)} />
                      <span className="grid h-10 place-items-center rounded-full text-xs capitalize ring-1 ring-inset ring-black/15 peer-checked:bg-chrome peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-silver">
                        {f === "true" ? "True to size" : f}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div aria-live="polite" className="mt-5 min-h-12">
                {rec && (
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm">
                      We recommend <strong className="display ml-1 text-lg">{rec.size}</strong>
                      {rec.outOfRange && <span className="mt-1 block text-xs text-ash">Outside our size range. Check the chart below.</span>}
                    </p>
                    <button
                      type="button"
                      className="pill px-4 py-2.5"
                      onClick={() => {
                        onPick(rec.size);
                        setOpen(false);
                      }}
                    >
                      Select {rec.size}
                    </button>
                  </div>
                )}
              </div>
              <p className="text-xs text-ash">{product.fitNote}</p>
            </section>

            <table className="w-full text-left text-sm">
              <caption className="sr-only">{chart.title}, body measurements in {unit === "in" ? "inches" : "centimeters"}</caption>
              <thead>
                <tr className="eyebrow">
                  <th scope="col" className="pb-3 font-normal">Size</th>
                  {chart.columns.map((c) => (
                    <th key={c} scope="col" className="pb-3 font-normal">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {chart.rows.map((r) => (
                  <tr key={r.size} className={rec?.size === r.size ? "text-chrome" : "text-chrome/80"}>
                    <th scope="row" className="py-3 font-medium">{r.size}</th>
                    {r.ranges.map((rg, i) => (
                      <td key={i} className="py-3 tabular-nums">{fmt(rg)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="space-y-2 text-xs leading-relaxed text-ash">
              <p className="text-chrome">How to measure</p>
              <p><strong className="font-medium text-chrome/90">Chest / bust:</strong> around the fullest part, tape level under the arms.</p>
              <p><strong className="font-medium text-chrome/90">Waist:</strong> around your natural waist, the narrowest part of the torso.</p>
              <p><strong className="font-medium text-chrome/90">Hip:</strong> around the fullest part of the hips, feet together.</p>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}
