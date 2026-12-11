"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/localList";
import { formatPrice, productImage, type Product } from "@/lib/products";
import { chartFor } from "@/lib/sizing";
import { HeartIcon } from "../Icons";
import { SizeGuide } from "./SizeGuide";

export function ProductBuy({ product, color: colorSlug, onColor }: { product: Product; color: string; onColor: (slug: string) => void }) {
  const cart = useCart();
  const single = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? product.sizes[0] : null);
  const color = product.colors.find((c) => c.slug === colorSlug)?.name ?? product.colors[0].name;
  const [nudge, setNudge] = useState(false);
  const wish = useWishlist();
  const saved = wish.has(product.slug);
  const chart = chartFor(product);

  const add = () => {
    if (!size) {
      setNudge(true);
      document.getElementById("size-legend")?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    cart.add({ slug: product.slug, size, color, qty: 1 });
  };

  return (
    <div className="space-y-8">
      {product.colors.length > 1 && (
        <fieldset>
          <legend className="eyebrow">
            Color <span className="ml-2 normal-case tracking-normal text-chrome">{color}</span>
          </legend>
          {/* Colorway thumbnails, as on Nike/Adidas PDPs */}
          <div className="mt-3 flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <label key={c.slug} className="cursor-pointer">
                <input type="radio" name="color" value={c.slug} checked={colorSlug === c.slug} onChange={() => onColor(c.slug)} className="peer sr-only" />
                <span className="concrete relative block h-20 w-16 overflow-hidden rounded-lg ring-1 ring-white/15 transition peer-checked:ring-2 peer-checked:ring-chrome peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-silver hover:ring-white/40">
                  <Image src={productImage(product, c.slug)} alt="" fill sizes="64px" className="object-contain p-1.5" />
                </span>
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!single && (
        <fieldset aria-describedby={nudge && !size ? "size-error" : undefined} className="relative">
          <legend id="size-legend" className="eyebrow">Size</legend>
          {chart && (
            <div className="absolute right-0 top-0">
              <SizeGuide
                product={product}
                chart={chart}
                onPick={(s) => {
                  setSize(s);
                  setNudge(false);
                }}
              />
            </div>
          )}
          <p className="mt-2 text-xs text-ash">
            <span className="text-chrome/90">{product.fit} fit.</span> {product.fitNote}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {product.sizes.map((s) => (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setNudge(false);
                  }}
                  className="peer sr-only"
                />
                <span className="grid h-11 place-items-center rounded-full text-xs ring-1 ring-inset ring-white/15 transition peer-checked:bg-chrome peer-checked:text-ink peer-checked:ring-chrome peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-silver hover:ring-white/40">
                  {s}
                </span>
              </label>
            ))}
          </div>
          {nudge && !size && (
            <p id="size-error" role="alert" className="mt-3 text-xs text-silver">
              Select a size to continue.
            </p>
          )}
        </fieldset>
      )}

      {/* Sticky on mobile so the CTA is always in thumb reach */}
      <div className="sticky bottom-0 -mx-5 border-t border-white/10 bg-ink/85 px-5 py-4 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="flex gap-2">
          <button type="button" onClick={add} className="pill flex-1 py-4">
            Add to bag · {formatPrice(product.price)}
          </button>
          <button
            type="button"
            onClick={() => wish.toggle(product.slug)}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="grid w-14 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-white/20 transition hover:ring-white/50"
          >
            <HeartIcon filled={saved} />
          </button>
        </div>
      </div>
    </div>
  );
}
