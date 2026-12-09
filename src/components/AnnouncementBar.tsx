"use client";

import { useEffect, useState } from "react";
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, formatPrice } from "@/lib/products";
import { useReducedMotion } from "@/lib/useReducedMotion";

const messages = [
  `Free shipping on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}`,
  `Free ${RETURN_DAYS}-day returns`,
  "Secure checkout by Stripe",
];

/** Slim rotating policy bar. Static (first message) for reduced motion. */
export function AnnouncementBar() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), 4500);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <div className="relative h-8 overflow-hidden border-b border-white/5 bg-coal text-center" role="region" aria-label="Store benefits">
      {messages.map((m, n) => (
        <p
          key={m}
          aria-hidden={n !== i}
          className={`absolute inset-0 flex items-center justify-center text-[0.62rem] uppercase tracking-[0.22em] text-silver transition-all duration-700 ease-out-expo ${
            n === i ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          {m}
        </p>
      ))}
    </div>
  );
}
