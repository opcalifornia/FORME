"use client";

import { useCart } from "@/lib/cart";

export function OpenBag() {
  const { setOpen } = useCart();
  return (
    <button type="button" className="pill" onClick={() => setOpen(true)}>
      View bag
    </button>
  );
}
