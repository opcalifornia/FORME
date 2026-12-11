"use client";

import { useEffect } from "react";
import { ProductCarousel } from "@/components/ProductCarousel";
import { useRecentlyViewed } from "@/lib/localList";
import { getProduct, type Product } from "@/lib/products";

/** Records this product as viewed and shows the others you've looked at. */
export function RecentlyViewed({ current }: { current?: string }) {
  const { list, push } = useRecentlyViewed();
  useEffect(() => {
    if (current) push(current);
  }, [current, push]);
  const items = list
    .filter((s) => s !== current)
    .map(getProduct)
    .filter((p): p is Product => !!p)
    .slice(0, 10);
  return <ProductCarousel id="recent-h" title="Recently viewed" products={items} />;
}
