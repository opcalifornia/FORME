"use client";

import Link from "next/link";
import { useState } from "react";
import { lineKey, useCart } from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD, formatPrice, getProduct } from "@/lib/products";
import { Dialog } from "./Dialog";
import { CloseIcon } from "./Icons";

export function CartDrawer() {
  const cart = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const close = () => cart.setOpen(false);

  async function checkout() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: cart.lines }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout is unavailable right now.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed.");
      setBusy(false);
    }
  }

  return (
    <Dialog open={cart.open} onClose={close} label="Shopping bag" side="right">
      <div className="flex h-full flex-col">
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-5">
          <h2 className="eyebrow text-chrome">Bag ({cart.count})</h2>
          <button type="button" onClick={close} aria-label="Close bag" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/5">
            <CloseIcon />
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="text-sm text-ash">Your bag is empty.</p>
            <Link href="/shop" onClick={close} className="pill">Shop now</Link>
          </div>
        ) : (
          <>
            <ShippingProgress subtotal={cart.subtotal} />
            <ul className="flex-1 divide-y divide-white/5 overflow-y-auto px-5">
              {cart.lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                const k = lineKey(l);
                return (
                  <li key={k} className="flex gap-4 py-5">
                    <div className="concrete h-24 w-20 shrink-0 overflow-hidden rounded-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.images[0]} alt="" className="h-full w-full object-contain p-1" loading="lazy" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3 text-sm">
                        <Link href={`/product/${p.slug}`} onClick={close} className="truncate hover:underline">{p.name}</Link>
                        <span>{formatPrice(p.price * l.qty)}</span>
                      </div>
                      <p className="mt-1 text-xs text-ash">{l.color} · {l.size}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-white/15" role="group" aria-label={`Quantity of ${p.name}`}>
                          <button type="button" className="h-8 w-8" aria-label="Decrease quantity" onClick={() => cart.setQty(k, l.qty - 1)}>−</button>
                          <span className="w-6 text-center text-xs" aria-live="polite">{l.qty}</span>
                          <button type="button" className="h-8 w-8" aria-label="Increase quantity" onClick={() => cart.setQty(k, l.qty + 1)}>+</button>
                        </div>
                        <button type="button" className="text-xs text-ash underline-offset-4 hover:text-white hover:underline" onClick={() => cart.remove(k)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-white/10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex justify-between text-sm">
                <span className="text-ash">Subtotal</span>
                <span>{formatPrice(cart.subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-ash">Shipping and taxes calculated at checkout.</p>
              {error && <p role="alert" className="mt-3 text-xs text-silver">{error}</p>}
              <button type="button" onClick={checkout} disabled={busy} className="pill mt-5 w-full disabled:opacity-60">
                {busy ? "Redirecting…" : "Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}

function ShippingProgress({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className="border-b border-white/10 px-5 py-4">
      <p className="text-xs text-chrome" aria-live="polite">
        {left > 0 ? (
          <>You&rsquo;re <strong className="font-semibold">{formatPrice(left)}</strong> away from free shipping</>
        ) : (
          "You’ve unlocked free shipping"
        )}
      </p>
      <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Progress to free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
        <div className="h-full rounded-full bg-gradient-to-r from-ash via-silver to-chrome transition-[width] duration-700 ease-out-expo" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
