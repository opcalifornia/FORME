"use client";

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { useWishlist } from "@/lib/localList";
import { getProduct, type Product } from "@/lib/products";

export function WishlistGrid() {
  const { list } = useWishlist();
  const items = list.map(getProduct).filter((p): p is Product => !!p);
  if (!items.length)
    return (
      <div className="mt-16 flex flex-col items-start gap-6 px-1">
        <p className="text-sm text-ash">Nothing saved yet. Tap the heart on any piece to keep it here.</p>
        <Link href="/shop" className="pill">Shop now</Link>
      </div>
    );
  return (
    <>
      <p className="mt-8 px-1 text-xs text-ash">
        {items.length} saved {items.length === 1 ? "piece" : "pieces"} · stored on this device
      </p>
      <h2 className="sr-only">Saved products</h2>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
