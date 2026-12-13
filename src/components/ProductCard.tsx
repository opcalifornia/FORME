"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/localList";
import { badgeLabel, categoryLabel, formatPrice, productImage, type Product } from "@/lib/products";
import { CloseIcon, HeartIcon } from "./Icons";

/**
 * Product tile: badge, back view on hover, color swatches that switch the image,
 * wishlist heart and quick add. Buttons are siblings of links, never nested inside them.
 */
export function ProductCard({
  product,
  priority = false,
  colorHint = [],
  variant = "default",
}: {
  product: Product;
  priority?: boolean;
  colorHint?: string[];
  /** "centered": the homepage Best Sellers style (name, price, swatches centred) */
  variant?: "default" | "centered";
}) {
  const centered = variant === "centered";
  // Show the colorway the shopper filtered by, if this product has it.
  const start = product.colors.find((c) => colorHint.includes(c.slug)) ?? product.colors[0];
  const [color, setColor] = useState(start.slug);
  useEffect(() => setColor(start.slug), [start.slug]);
  const colorName = product.colors.find((c) => c.slug === color)?.name ?? start.name;
  const href = `/product/${product.slug}${color !== product.colors[0].slug ? `?color=${color}` : ""}`;
  const wish = useWishlist();
  const saved = wish.has(product.slug);
  const cart = useCart();
  const [quick, setQuick] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const badge = product.badges[0];

  useEffect(() => {
    if (!quick) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setQuick(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [quick]);

  const add = (size: string) => {
    cart.add({ slug: product.slug, size, color: colorName, qty: 1 });
    setQuick(false);
  };
  const quickAdd = () => (product.sizes.length === 1 ? add(product.sizes[0]) : setQuick(true));
  const sizes = "(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw";

  return (
    <article className="group relative">
      <div className={`concrete relative overflow-hidden ${centered ? "aspect-[10/9]" : "aspect-[4/5] rounded-sm"}`}>
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image src={productImage(product, color, "front")} alt="" fill priority={priority} sizes={sizes} className="object-contain p-5 transition-opacity duration-500 group-hover:opacity-0" />
          {/* back view on hover (desktop) */}
          <Image src={productImage(product, color, "back")} alt="" fill sizes={sizes} className="object-contain p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        {badge && !centered && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-white/85 px-2 py-1 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-chrome">
            {badgeLabel[badge]}
          </span>
        )}

        <button
          type="button"
          onClick={() => wish.toggle(product.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition hover:bg-black/5 ${saved ? "text-chrome" : "text-chrome/70"}`}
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
          <div ref={panel} role="group" aria-label={`Choose a size for ${product.name}`} className="absolute inset-x-2 bottom-2 rounded-lg bg-ink/90 p-2.5 ring-1 ring-black/10 backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ash">Quick add · {colorName}</span>
              <button type="button" onClick={() => setQuick(false)} aria-label="Close quick add" className="grid h-6 w-6 place-items-center text-ash hover:text-chrome">
                <CloseIcon width={14} height={14} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {product.sizes.map((s) => (
                <button key={s} type="button" onClick={() => add(s)} className="h-8 rounded-full text-[0.7rem] ring-1 ring-inset ring-black/20 transition hover:bg-chrome hover:text-ink">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={`mt-3 text-sm ${centered ? "text-center" : ""}`}>
        {centered ? (
          <>
            <h3 className="font-[family-name:var(--font-display)] text-[0.72rem] font-medium uppercase tracking-[0.04em] text-chrome">
              <Link href={href} className="underline-offset-4 hover:underline">FORME {product.name}</Link>
            </h3>
            <p className="mt-1 text-[0.8rem] text-silver">{formatPrice(product.price)}</p>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3">
              <h3 className="min-w-0 text-chrome">
                <Link href={href} className="underline-offset-4 hover:underline">{product.name}</Link>
              </h3>
              <p className="shrink-0 text-silver">{formatPrice(product.price)}</p>
            </div>
            <p className="mt-0.5 text-xs text-ash">
              {product.gender === "unisex" ? categoryLabel[product.category] : `${product.gender === "men" ? "Men’s" : "Women’s"} ${categoryLabel[product.category]}`}
            </p>
          </>
        )}
        {product.colors.length > 1 ? (
          <ul className={`mt-1 flex ${centered ? "justify-center" : "-ml-1"}`} aria-label="Colors">
            {product.colors.map((c) => (
              <li key={c.slug}>
                {/* 24px hit area around a 14px swatch */}
                <button
                  type="button"
                  onClick={() => setColor(c.slug)}
                  aria-pressed={color === c.slug}
                  aria-label={`${product.name} in ${c.name}`}
                  title={c.name}
                  className="group/sw grid h-6 w-6 place-items-center"
                >
                  <span
                    aria-hidden
                    className={`block h-3.5 w-3.5 rounded-full ring-1 ring-offset-2 ring-offset-ink transition ${color === c.slug ? "ring-chrome" : "ring-black/25 group-hover/sw:ring-black/60"}`}
                    style={{ background: c.hex }}
                  />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-0.5 text-xs text-ash">{colorName}</p>
        )}
      </div>
    </article>
  );
}
