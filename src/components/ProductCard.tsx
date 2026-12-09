"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/localList";
import { formatPrice, type Product } from "@/lib/products";
import { CloseIcon, HeartIcon } from "./Icons";

/**
 * Product tile with wishlist heart, quick add (pick a size without leaving the grid)
 * and color swatches. Buttons are siblings of the links, never nested inside them.
 */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const href = `/product/${product.slug}`;
  const wish = useWishlist();
  const saved = wish.has(product.slug);
  const cart = useCart();
  const [quick, setQuick] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!quick) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuick(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [quick]);

  const add = (size: string) => {
    cart.add({ slug: product.slug, size, color: product.colors[0].name, qty: 1 });
    setQuick(false);
  };
  const quickAdd = () => (product.sizes.length === 1 ? add(product.sizes[0]) : setQuick(true));

  return (
    <article className="group relative">
      <div className="concrete relative aspect-[4/5] overflow-hidden rounded-xl">
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image
            src={product.images[0]}
            alt=""
            fill
            priority={priority}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
            className="object-contain p-4 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
        </Link>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />

        <button
          type="button"
          onClick={() => wish.toggle(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition hover:bg-black/50 ${saved ? "text-chrome" : "text-chrome/70"}`}
        >
          <HeartIcon filled={saved} width={18} height={18} />
        </button>

        {!quick && (
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Quick add ${product.name}`}
            className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-chrome/90 text-lg leading-none text-ink transition hover:bg-white sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
          >
            +
          </button>
        )}

        {quick && (
          <div ref={panel} role="group" aria-label={`Choose a size for ${product.name}`} className="absolute inset-x-2 bottom-2 rounded-lg bg-ink/90 p-2.5 backdrop-blur-md ring-1 ring-white/10">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ash">Quick add</span>
              <button type="button" onClick={() => setQuick(false)} aria-label="Close quick add" className="grid h-6 w-6 place-items-center text-ash hover:text-white">
                <CloseIcon width={14} height={14} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {product.sizes.map((s) => (
                <button key={s} type="button" onClick={() => add(s)} className="h-8 rounded-full text-[0.7rem] ring-1 ring-inset ring-white/20 transition hover:bg-chrome hover:text-ink">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 text-sm">
        <div className="min-w-0">
          <h3 className="text-chrome">
            <Link href={href} className="hover:underline underline-offset-4">{product.name}</Link>
          </h3>
          {product.colors.length > 1 ? (
            <ul className="mt-1.5 flex gap-1.5" aria-label={`${product.colors.length} colors`}>
              {product.colors.map((c) => (
                <li key={c.name} title={c.name} className="h-3 w-3 rounded-full ring-1 ring-white/25" style={{ background: c.hex }}>
                  <span className="sr-only">{c.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-0.5 text-xs text-ash">{product.colors[0].name}</p>
          )}
        </div>
        <p className="text-silver">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
