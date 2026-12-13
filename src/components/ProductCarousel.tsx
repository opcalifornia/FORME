"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/lib/products";
import { ArrowIcon } from "./Icons";
import { ProductCard } from "./ProductCard";

/** Native scroll-snap shelf (swipe on touch, arrows + keys on desktop). */
export function ProductCarousel({ title, eyebrow, products, href, id }: { title: string; eyebrow?: string; products: Product[]; href?: string; id: string }) {
  const track = useRef<HTMLUListElement>(null);
  if (!products.length) return null;
  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <section aria-labelledby={id} className="py-14 sm:py-20">
      <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id} className="display metal mt-3 text-2xl sm:text-4xl">{title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {href && <Link href={href} className="mr-2 text-xs uppercase tracking-[0.16em] text-chrome/80 underline-offset-4 hover:text-chrome hover:underline">Shop all</Link>}
          <button type="button" onClick={() => page(-1)} aria-label={`Previous ${title}`} className="hidden h-10 w-10 place-items-center rounded-full ring-1 ring-inset ring-black/15 hover:ring-black/40 sm:grid">
            <ArrowIcon className="rotate-180" width={16} height={16} />
          </button>
          <button type="button" onClick={() => page(1)} aria-label={`Next ${title}`} className="hidden h-10 w-10 place-items-center rounded-full ring-1 ring-inset ring-black/15 hover:ring-black/40 sm:grid">
            <ArrowIcon width={16} height={16} />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") page(1);
          if (e.key === "ArrowLeft") page(-1);
        }}
        className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] focus-visible:outline-none sm:gap-5 sm:scroll-px-6 sm:px-6 lg:scroll-px-10 lg:px-10"
      >
        {products.map((p) => (
          <li key={p.slug} className="w-[68vw] min-w-0 shrink-0 snap-start sm:w-[38vw] lg:w-[calc((100%-5rem)/4.3)]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
