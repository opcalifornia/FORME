import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CollectionGrid } from "@/components/CollectionCards";
import { ProductCarousel } from "@/components/ProductCarousel";
import { getProduct, inGender, isBestseller, isNew, productImage, products, sorts } from "@/lib/products";

export const metadata: Metadata = {
  title: "New & Featured",
  description: "The latest FORME drops, best sellers and collections.",
  alternates: { canonical: "/new" },
};

export default function NewFeatured() {
  const fresh = products.filter(isNew).sort(sorts.newest.fn);
  const hero = getProduct("aero-run-jacket")!;
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_50%_at_70%_50%,rgba(255,255,255,0.08),transparent_70%)]" />
        <div className="relative mx-auto grid min-h-[80svh] max-w-[1600px] items-center gap-6 px-4 pb-12 pt-28 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-10">
          <div>
            <p className="eyebrow">New &amp; Featured</p>
            <h1 className="display metal mt-4 text-[clamp(2.8rem,10vw,7.5rem)]">Just in.</h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ash sm:text-base">
              The new Aero Run collection leads this drop: ultralight, ventilated and reflective kit for every kind of mile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/new-arrivals" className="pill">Shop new arrivals</Link>
              <Link href="/collections/aero" className="pill pill-ghost">Explore Aero Run</Link>
            </div>
          </div>
          <Link href={`/product/${hero.slug}`} className="relative mx-auto block aspect-square w-[min(80vw,560px)]" aria-label={`${hero.name}, new`}>
            <Image src={productImage(hero, "silver")} alt="" fill priority sizes="(min-width:1024px) 560px, 80vw" className="object-contain" />
          </Link>
        </div>
      </section>
      <ProductCarousel id="n-all" eyebrow="Just in" title="New arrivals" products={fresh} href="/new-arrivals" />
      <ProductCarousel id="n-men" title="New for men" products={fresh.filter((p) => inGender(p, "men"))} href="/men/all?sort=newest" />
      <ProductCarousel id="n-women" title="New for women" products={fresh.filter((p) => inGender(p, "women"))} href="/women/all?sort=newest" />
      <ProductCarousel id="n-best" eyebrow="Most loved" title="Best sellers" products={products.filter(isBestseller).sort(sorts.bestselling.fn)} href="/bestsellers" />
      <section aria-labelledby="n-col" className="mx-auto max-w-[1600px] px-4 pb-24 pt-10 sm:px-6 lg:px-10">
        <p className="eyebrow">Collections</p>
        <h2 id="n-col" className="display metal mb-8 mt-3 text-2xl sm:text-4xl">Shop the collections</h2>
        <CollectionGrid />
      </section>
    </>
  );
}
