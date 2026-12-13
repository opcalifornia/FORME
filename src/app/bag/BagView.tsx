"use client";

import Image from "next/image";
import Link from "next/link";
import { ShippingProgress } from "@/components/CartDrawer";
import { ProductCarousel } from "@/components/ProductCarousel";
import { lineKey, useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/localList";
import { FREE_SHIPPING_THRESHOLD, SHIPPING, formatPrice, getProduct, isBestseller, productImage, products, sorts } from "@/lib/products";
import { useCheckout } from "@/lib/useCheckout";

export function BagView() {
  const cart = useCart();
  const wish = useWishlist();
  const { checkout, busy, error } = useCheckout();
  const shipping = cart.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING.standard;
  const inBag = new Set(cart.lines.map((l) => l.slug));
  const suggestions = products.filter((p) => !inBag.has(p.slug) && isBestseller(p)).sort(sorts.bestselling.fn);

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 pb-10 pt-28 sm:px-6">
        <h1 className="display metal text-3xl sm:text-5xl">Bag</h1>
        {cart.lines.length === 0 ? (
          <div className="mt-10 flex flex-col items-start gap-6">
            <p className="text-sm text-ash">There are no items in your bag.</p>
            <div className="flex gap-3">
              <Link href="/shop" className="pill">Shop now</Link>
              {wish.list.length > 0 && <Link href="/wishlist" className="pill pill-ghost">View wishlist</Link>}
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {cart.lines.map((l) => {
                const p = getProduct(l.slug);
                if (!p) return null;
                const k = lineKey(l);
                const colorSlug = p.colors.find((c) => c.name === l.color)?.slug;
                return (
                  <li key={k} className="flex gap-4 py-6 sm:gap-6">
                    <Link href={`/product/${p.slug}${colorSlug && colorSlug !== p.colors[0].slug ? `?color=${colorSlug}` : ""}`} className="concrete relative h-36 w-28 shrink-0 overflow-hidden rounded-lg sm:h-44 sm:w-36" tabIndex={-1} aria-hidden>
                      <Image src={productImage(p, colorSlug)} alt="" fill sizes="144px" className="object-contain p-2" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <Link href={`/product/${p.slug}`} className="text-sm text-chrome hover:underline sm:text-base">{p.name}</Link>
                        <span className="text-sm">{formatPrice(p.price * l.qty)}</span>
                      </div>
                      <p className="mt-1 text-xs text-ash">{l.color} · Size {l.size}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                        <label className="flex items-center gap-2 text-xs text-ash">
                          Qty
                          <select value={l.qty} onChange={(e) => cart.setQty(k, Number(e.target.value))} className="rounded-full bg-transparent px-3 py-1.5 text-xs text-chrome ring-1 ring-inset ring-black/15 focus:outline-none" aria-label={`Quantity of ${p.name}`}>
                            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n} className="bg-ink">{n}</option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          className="text-xs text-ash underline-offset-4 hover:text-chrome hover:underline"
                          onClick={() => {
                            if (!wish.has(p.slug)) wish.toggle(p.slug);
                            cart.remove(k);
                          }}
                        >
                          Move to wishlist
                        </button>
                        <button type="button" className="text-xs text-ash underline-offset-4 hover:text-chrome hover:underline" onClick={() => cart.remove(k)}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside aria-labelledby="summary-h" className="lg:sticky lg:top-24 lg:self-start">
              <h2 id="summary-h" className="eyebrow text-chrome">Summary</h2>
              <div className="-mx-5 mt-2">
                <ShippingProgress subtotal={cart.subtotal} />
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-ash">Subtotal</dt><dd>{formatPrice(cart.subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-ash">Estimated shipping</dt><dd>{shipping ? formatPrice(shipping) : "Free"}</dd></div>
                <div className="flex justify-between"><dt className="text-ash">Estimated tax</dt><dd className="text-ash">At checkout</dd></div>
                <div className="flex justify-between border-t border-black/10 pt-4 text-base"><dt>Total</dt><dd>{formatPrice(cart.subtotal + shipping)}</dd></div>
              </dl>
              {error && <p role="alert" className="mt-4 text-xs text-silver">{error}</p>}
              <button type="button" onClick={checkout} disabled={busy} className="pill mt-6 w-full py-4 disabled:opacity-60">{busy ? "Redirecting…" : "Checkout"}</button>
              <p className="mt-4 text-xs text-ash">Secure checkout by Stripe. Free returns within 30 days.</p>
            </aside>
          </div>
        )}
      </div>
      <ProductCarousel id="bag-suggest" eyebrow="Complete your kit" title="You might also like" products={suggestions} />
    </>
  );
}
