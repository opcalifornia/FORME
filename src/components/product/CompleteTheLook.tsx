"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct, productImage, type Product } from "@/lib/products";

/**
 * "Buy the outfit": the pieces this product is styled with, each with its own size
 * picker, and one button that adds every selected piece to the bag.
 */
export function CompleteTheLook({ product }: { product: Product }) {
  const items = product.pairsWith.map(getProduct).filter((p): p is Product => !!p);
  const cart = useCart();
  const [picked, setPicked] = useState<Record<string, { on: boolean; size: string }>>(() =>
    Object.fromEntries(items.map((p) => [p.slug, { on: true, size: p.sizes.length === 1 ? p.sizes[0] : "" }])),
  );
  const [error, setError] = useState(false);
  if (!items.length) return null;

  const chosen = items.filter((p) => picked[p.slug].on);
  const total = chosen.reduce((n, p) => n + p.price, 0);

  const addAll = () => {
    if (!chosen.length) return;
    if (chosen.some((p) => !picked[p.slug].size)) {
      setError(true);
      return;
    }
    // Each add also opens the bag, so the shopper lands on the result.
    chosen.forEach((p) => cart.add({ slug: p.slug, size: picked[p.slug].size, color: p.colors[0].name, qty: 1 }));
    setError(false);
  };

  return (
    <section aria-labelledby="look-h" className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-6 lg:px-10">
      <div className="px-1">
        <p className="eyebrow">Wear it with</p>
        <h2 id="look-h" className="display metal mt-3 text-2xl sm:text-4xl">Complete the look</h2>
      </div>
      <ul className="mt-8 divide-y divide-white/5 border-y border-white/5">
        {items.map((p) => {
          const st = picked[p.slug];
          const set = (v: Partial<typeof st>) =>
            setPicked((s) => {
              const next = { ...s, [p.slug]: { ...s[p.slug], ...v } };
              // clear the prompt as soon as every selected piece has a size
              if (items.every((it) => !next[it.slug].on || next[it.slug].size)) setError(false);
              return next;
            });
          const missing = error && st.on && !st.size;
          return (
            <li key={p.slug} className="flex items-center gap-4 py-4">
              <input
                type="checkbox"
                checked={st.on}
                onChange={(e) => set({ on: e.target.checked })}
                aria-label={`Include ${p.name}`}
                className="h-4 w-4 shrink-0 accent-[#eef0f3]"
              />
              <Link href={`/product/${p.slug}`} tabIndex={-1} aria-hidden className="concrete relative h-20 w-16 shrink-0 overflow-hidden rounded-md">
                <Image src={productImage(p)} alt="" fill sizes="64px" className="object-contain p-1" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.slug}`} className="block truncate text-sm hover:underline">{p.name}</Link>
                <p className="text-xs text-ash">{formatPrice(p.price)}</p>
              </div>
              {p.sizes.length > 1 ? (
                <select
                  value={st.size}
                  onChange={(e) => set({ size: e.target.value, on: true })}
                  aria-label={`Size for ${p.name}`}
                  aria-invalid={missing}
                  className={`h-10 rounded-full bg-transparent px-3 text-xs ring-1 ring-inset focus:outline-none ${missing ? "ring-chrome" : "ring-white/15"}`}
                >
                  <option value="" className="bg-ink">Size</option>
                  {p.sizes.map((s) => (
                    <option key={s} value={s} className="bg-ink">{s}</option>
                  ))}
                </select>
              ) : (
                <span className="px-3 text-xs text-ash">{p.sizes[0]}</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        {error && (
          <p role="alert" className="text-xs text-silver sm:mr-auto">
            Choose a size for each selected piece.
          </p>
        )}
        <button type="button" onClick={addAll} disabled={!chosen.length} className="pill disabled:opacity-50">
          Add {chosen.length} {chosen.length === 1 ? "piece" : "pieces"} · {formatPrice(total)}
        </button>
      </div>
    </section>
  );
}
