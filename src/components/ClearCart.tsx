"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Empties the bag once an order is confirmed. */
export function ClearCart() {
  const { clear } = useCart();
  useEffect(() => clear(), [clear]);
  return null;
}
