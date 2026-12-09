"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const steps = [
  {
    k: "01",
    title: "Breathable mesh",
    body: "Laser-cut ventilation zones dump heat where you build it. Air in, sweat out.",
    image: "/images/detail-mesh.webp",
  },
  {
    k: "02",
    title: "Engineered knit",
    body: "Four-way stretch knit that recovers its shape every rep, and feels like nothing on.",
    image: "/images/detail-knit.webp",
  },
  {
    k: "03",
    title: "Built to last",
    body: "Flatlock seams, bonded hems and a reflective F mark. Made for hard training, not one season.",
    image: "/images/detail-mesh.webp",
  },
];

/**
 * Scroll-driven macro section: a sticky stage where the fabric zooms in while
 * three captions hand off to each other. Reduced motion: static stacked layout.
 */
export function FabricDetail() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const imgs = gsap.utils.toArray<HTMLElement>("[data-img]");
        const texts = gsap.utils.toArray<HTMLElement>("[data-step]");
        gsap.set([...imgs.slice(1), ...texts.slice(1)], { autoAlpha: 0 });
        gsap.set(texts.slice(1), { y: 30 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.fromTo("[data-lens]", { scale: 1 }, { scale: 1.9, duration: 3 }, 0)
          .to("[data-progress]", { scaleX: 1, duration: 3 }, 0);
        steps.slice(1).forEach((_, i) => {
          const at = i + 0.85;
          tl.to(imgs[i + 1], { autoAlpha: 1, duration: 0.3 }, at)
            .to(texts[i], { autoAlpha: 0, y: -30, duration: 0.25 }, at)
            .to(texts[i + 1], { autoAlpha: 1, y: 0, duration: 0.25 }, at + 0.1);
        });
      }, root);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <section aria-labelledby="fabric-h" className="mx-auto max-w-5xl px-6 py-24">
        <h2 id="fabric-h" className="eyebrow">The detail</h2>
        <div className="mt-10 grid gap-12 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.k}>
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <Image src={s.image} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="display mt-5 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-ash">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={root} aria-labelledby="fabric-h" className="relative h-[320svh]">
      <div className="sticky top-0 mx-auto flex h-svh max-w-7xl flex-col overflow-hidden lg:flex-row lg:items-center lg:justify-center lg:gap-20 lg:px-10">
        <h2 id="fabric-h" className="eyebrow absolute left-6 top-20 z-20 sm:left-10">The detail</h2>

        {/* Macro "lens" */}
        <div className="relative mx-auto mt-[16svh] aspect-square w-[min(84vw,56svh)] shrink-0 lg:mx-0 lg:mt-0 lg:w-[min(42vw,66svh)] overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_120px_rgba(0,0,0,0.8)]">
          <div data-lens className="absolute inset-0 will-change-transform">
            {steps.map((s, i) => (
              <div key={s.k} data-img className="absolute inset-0">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width:640px) 56vh, 84vw"
                  className="object-cover"
                  style={i === 2 ? { transform: "rotate(90deg) scale(1.3)" } : undefined}
                />
              </div>
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.12),transparent_55%)]" />
        </div>

        {/* Captions */}
        <div className="relative mx-auto mt-8 h-40 w-full max-w-md px-6 text-center lg:mx-0 lg:mt-0 lg:h-56 lg:px-0 lg:text-left">
          {steps.map((s) => (
            <div key={s.k} data-step className="absolute inset-x-6 top-0 lg:inset-x-0">
              <p className="eyebrow">{s.k} / 03</p>
              <h3 className="display metal mt-3 text-2xl sm:text-3xl lg:text-5xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ash lg:mt-5 lg:text-base">{s.body}</p>
            </div>
          ))}
        </div>

        <div aria-hidden className="absolute bottom-8 left-1/2 h-px w-32 -translate-x-1/2 bg-white/10">
          <div data-progress className="h-full origin-left scale-x-0 bg-silver" />
        </div>
      </div>
    </section>
  );
}
