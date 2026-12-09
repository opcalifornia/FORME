"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SpinViewer } from "@/components/spin/SpinViewer";
import { formatPrice, type Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Scroll-scrubbed hero. The section is tall; its inner stage is CSS-sticky (no GSAP
 * pin = no pin-spacer layout thrash on iOS). Scrolling through it turns the product
 * one full rotation while the headline recedes behind it.
 */
export function Hero({ product, headline = ["Move", "better."] }: { product: Product; headline?: [string, string] }) {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        // transform/opacity only: compositor-friendly
        tl.to(title.current, { scale: 0.86, yPercent: -6, opacity: 0.55, duration: 1 }, 0)
          .to(intro.current, { opacity: 0, y: -20, duration: 0.25 }, 0);
      }, section);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  return (
    <section ref={section} aria-label="Featured product" className={reduced ? "relative" : "relative h-[260svh]"}>
      <div className="sticky top-0 flex h-svh min-h-[560px] flex-col items-center justify-center overflow-hidden">
        {/* Spotlight + floor */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_42%,rgba(255,255,255,0.09),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-[radial-gradient(70%_60%_at_50%_0%,rgba(255,255,255,0.05),transparent_70%)]" />

        <div ref={intro} className="absolute top-[max(6.5rem,14svh)] text-center">
          <p className="eyebrow">FORME · Athletic Apparel</p>
        </div>

        {/* Headline sits BEHIND the product */}
        <h1
          ref={title}
          className="display metal pointer-events-none absolute left-1/2 top-[46%] w-full -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(3rem,16vw,15rem)] leading-[1.15] sm:leading-[0.95] will-change-transform"
        >
          <span className="block">{headline[0]}</span>
          <span className="block">{headline[1]}</span>
        </h1>

        <div className="relative z-10 mt-[4svh] w-[min(70vw,52svh,600px)]">
          <SpinViewer
            folder={product.spin}
            frames={product.frames}
            alt={`${product.name}, rotating`}
            mode="scroll"
            trigger={section}
            priority
          />
        </div>

        <div className="absolute bottom-[max(2rem,6svh)] z-20 flex flex-col items-center gap-4 px-6 text-center">
          <p className="text-sm text-silver">
            {product.name} <span className="text-ash">· {formatPrice(product.price)}</span>
          </p>
          <div className="flex gap-3">
            <Link href={`/product/${product.slug}`} className="pill">Shop now</Link>
            <Link href="/shop" className="pill pill-ghost">Explore</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
