"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { SpinViewer } from "@/components/spin/SpinViewer";
import { productImage, type Product } from "@/lib/products";
import { ProductBuy } from "./ProductBuy";

type View = "spin" | "front" | "back" | "detail";
const viewLabel: Record<View, string> = { spin: "360°", front: "Front", back: "Back", detail: "Detail" };

/**
 * Gallery + buy panel sharing one color. The 360° spin exists for the default colorway
 * (one spin folder per product); other colorways show their stills. ?color= is kept in
 * the URL so a colorway can be linked to directly.
 */
export function ProductExperience({ product, header, details }: { product: Product; header: ReactNode; details: ReactNode }) {
  const def = product.colors[0].slug;
  const [color, setColor] = useState(def);
  const [view, setView] = useState<View>("spin");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("color");
    if (c && product.colors.some((x) => x.slug === c)) {
      setColor(c);
      if (c !== def) setView("front");
    }
  }, [product, def]);

  const pickColor = (c: string) => {
    setColor(c);
    if (c !== def && view === "spin") setView("front");
    const url = new URL(window.location.href);
    if (c === def) url.searchParams.delete("color");
    else url.searchParams.set("color", c);
    window.history.replaceState(null, "", url);
  };

  const views: View[] = color === def ? ["spin", "front", "back", "detail"] : ["front", "back", "detail"];
  const colorName = product.colors.find((c) => c.slug === color)?.name;

  return (
    <div className="mx-auto grid max-w-[1600px] gap-8 px-4 pt-24 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-28">
      {/* Gallery */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_45%,rgba(255,255,255,0.08),transparent_70%)]" />
          <div className="relative mx-auto w-[min(100%,640px)]">
            {view === "spin" ? (
              <>
                <SpinViewer folder={product.spin} frames={product.frames} alt={product.name} mode="drag" priority />
                <p className="eyebrow -mt-6 text-center text-[0.55rem]" aria-hidden>Drag to rotate</p>
              </>
            ) : (
              <div className="concrete relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  key={color + view}
                  src={productImage(product, color, view === "back" ? "back" : "front")}
                  alt={`${product.name} in ${colorName}, ${viewLabel[view].toLowerCase()} view`}
                  fill
                  priority
                  sizes="(min-width:1024px) 640px, 100vw"
                  className={`object-contain transition-transform duration-700 ease-out-expo ${view === "detail" ? "scale-[2.2] object-[50%_30%]" : "p-6"}`}
                />
              </div>
            )}
          </div>
        </div>
        <div role="group" aria-label="Product views" className="mt-4 flex justify-center gap-2">
          {views.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={`concrete relative h-16 w-16 overflow-hidden rounded-lg text-[0.6rem] uppercase tracking-[0.14em] ring-1 transition ${view === v ? "ring-chrome" : "ring-white/15 hover:ring-white/40"}`}
            >
              {v === "spin" ? (
                <span className="grid h-full place-items-center text-chrome">360°</span>
              ) : (
                <>
                  <Image src={productImage(product, color, v === "back" ? "back" : "front")} alt="" fill sizes="64px" className={`object-contain ${v === "detail" ? "scale-[2.2] object-[50%_30%]" : "p-1.5"}`} />
                  <span className="sr-only">{viewLabel[v]}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Info + buy */}
      <div className="pb-10 lg:pt-6">
        {header}
        <div className="mt-8">
          <ProductBuy product={product} color={color} onColor={pickColor} />
        </div>
        {details}
      </div>
    </div>
  );
}
