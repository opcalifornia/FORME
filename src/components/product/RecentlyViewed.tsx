"use client";

import { useEffect } from "react";
import { ProductCard } from "@/components/ProductCard";
import { useRecentlyViewed } from "@/lib/localList";
import { getProduct, type Product } from "@/lib/products";

/** Records this product as viewed and shows the others you've looked at. */
export function RecentlyViewed({ current }: { current: string }) {
  const { list, push } = useRecentlyViewed();
  useEffect(() => push(current), [current, push]);
  const items = list
    .filter((s) => s !== current)
    .map(getProduct)
    .filter((p): p is Product => !!p)
    .slice(0, 4);
  if (!items.length) return null;
  return (
    <section aria-labelledby="recent-h" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
      <h2 id="recent-h" className="eyebrow px-1">Recently viewed</h2>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
