import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { CompleteTheLook } from "@/components/product/CompleteTheLook";
import { FabricSpecs } from "@/components/product/FabricSpecs";
import { ProductBuy } from "@/components/product/ProductBuy";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { SpinViewer } from "@/components/spin/SpinViewer";
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, formatPrice, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: `${p.name} | FORME`, description: p.description, images: [{ url: p.images[0] }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = products.filter((x) => x.slug !== p.slug && !p.pairsWith.includes(x.slug)).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images.map((i) => new URL(i, site.url).toString()),
    brand: { "@type": "Brand", name: "FORME" },
    offers: {
      "@type": "Offer",
      priceCurrency: p.currency.toUpperCase(),
      price: (p.price / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: new URL(`/product/${p.slug}`, site.url).toString(),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-6 px-5 pt-24 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8 lg:pt-28">
        <div className="relative lg:sticky lg:top-20 lg:self-start">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_45%,rgba(255,255,255,0.08),transparent_70%)]" />
          <div className="relative mx-auto w-[min(100%,560px)]">
            <SpinViewer folder={p.spin} frames={p.frames} alt={p.name} mode="drag" priority />
          </div>
          <p className="eyebrow -mt-6 text-center text-[0.55rem]" aria-hidden>
            Drag to rotate
          </p>
        </div>

        <div className="pb-10 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-xs text-ash">
            <Link href="/shop" className="hover:text-white">Shop</Link>
            <span aria-hidden> / </span>
            <Link href={`/shop?category=${p.category}`} className="capitalize hover:text-white">{p.category}</Link>
          </nav>
          <h1 className="display mt-4 text-3xl leading-tight sm:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg text-silver">{formatPrice(p.price)}</p>
          <p className="mt-6 max-w-prose text-sm leading-relaxed text-ash">{p.description}</p>

          <div className="mt-10">
            <ProductBuy product={p} />
          </div>

          <FabricSpecs product={p} />

          <details className="group mt-10 border-t border-white/10 py-5" open>
            <summary className="eyebrow flex cursor-pointer list-none items-center justify-between text-chrome">
              Details <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <ul className="mt-4 space-y-2 text-sm text-ash">
              {p.details.map((d) => (
                <li key={d}>— {d}</li>
              ))}
            </ul>
          </details>
          <details className="group border-t border-white/10 py-5">
            <summary className="eyebrow flex cursor-pointer list-none items-center justify-between text-chrome">
              Care <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <ul className="mt-4 space-y-2 text-sm text-ash">
              {p.care.map((c) => (
                <li key={c}>— {c}</li>
              ))}
            </ul>
          </details>
          <details className="group border-y border-white/10 py-5">
            <summary className="eyebrow flex cursor-pointer list-none items-center justify-between text-chrome">
              Shipping & returns <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-4 text-sm text-ash">
              Free standard shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Free returns within {RETURN_DAYS} days on unworn items with tags attached.
            </p>
          </details>
        </div>
      </div>

      <CompleteTheLook product={p} />
      <RecentlyViewed current={p.slug} />
      <section aria-labelledby="related-h" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 id="related-h" className="eyebrow px-1">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {related.map((r) => (
            <ProductCard key={r.slug} product={r} />
          ))}
        </div>
      </section>
    </>
  );
}
