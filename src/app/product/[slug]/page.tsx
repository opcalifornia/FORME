import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCarousel } from "@/components/ProductCarousel";
import { CompleteTheLook } from "@/components/product/CompleteTheLook";
import { FabricSpecs } from "@/components/product/FabricSpecs";
import { ProductExperience } from "@/components/product/ProductExperience";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import {
  FREE_SHIPPING_THRESHOLD,
  RETURN_DAYS,
  badgeLabel,
  categoryLabel,
  formatPrice,
  getCollection,
  getProduct,
  inGender,
  productImage,
  products,
  sorts,
} from "@/lib/products";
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
    openGraph: { title: `${p.name} | FORME`, description: p.description, images: [{ url: productImage(p) }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const collection = getCollection(p.collection)!;
  const g = p.gender === "unisex" ? null : p.gender;
  const genderName = g === "men" ? "Men" : g === "women" ? "Women" : null;

  // Breadcrumb follows the shopper's mental model: Gender › Category (or Accessories › Type).
  const crumbs =
    p.category === "accessories"
      ? [{ label: "Accessories", href: "/accessories" }]
      : [
          { label: genderName!, href: `/${g}` },
          { label: categoryLabel[p.category], href: `/${g}/${p.category}` },
        ];

  // "You might also like": same category & audience first, then same collection.
  const audience = (x: typeof p) => (g ? inGender(x, g) : true);
  const related = [
    ...products.filter((x) => x.slug !== p.slug && x.category === p.category && audience(x)),
    ...products.filter((x) => x.slug !== p.slug && x.collection === p.collection && x.category !== p.category && audience(x)),
  ]
    .filter((x) => !p.pairsWith.includes(x.slug))
    .sort(sorts.bestselling.fn)
    .slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.colors.map((c) => new URL(productImage(p, c.slug), site.url).toString()),
    brand: { "@type": "Brand", name: "FORME" },
    category: categoryLabel[p.category],
    color: p.colors.map((c) => c.name).join(", "),
    offers: {
      "@type": "Offer",
      priceCurrency: p.currency.toUpperCase(),
      price: (p.price / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      url: new URL(`/product/${p.slug}`, site.url).toString(),
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs, { label: p.name, href: `/product/${p.slug}` }].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };

  const header = (
    <>
      <nav aria-label="Breadcrumb" className="text-xs text-ash">
        <ol className="flex flex-wrap gap-1.5">
          <li><Link href="/" className="hover:text-chrome">Home</Link></li>
          {crumbs.map((c) => (
            <li key={c.href} className="flex gap-1.5">
              <span aria-hidden>/</span>
              <Link href={c.href} className="hover:text-chrome">{c.label}</Link>
            </li>
          ))}
        </ol>
      </nav>
      {p.badges[0] && <p className="eyebrow mt-6 text-chrome/80">{badgeLabel[p.badges[0]]}</p>}
      <h1 className="display mt-3 text-3xl leading-tight sm:text-4xl">{p.name}</h1>
      <p className="mt-2 text-sm text-ash">
        {genderName ? `${genderName}’s ${categoryLabel[p.category]}` : categoryLabel[p.category]} ·{" "}
        <Link href={`/collections/${collection.slug}`} className="underline-offset-4 hover:text-chrome hover:underline">{collection.name}</Link>
      </p>
      <p className="mt-4 text-lg text-silver">{formatPrice(p.price)}</p>
      <p className="mt-6 max-w-prose text-sm leading-relaxed text-ash">{p.description}</p>
    </>
  );

  const acc = (title: string, body: React.ReactNode, open = false) => (
    <details className="group border-t border-black/10 py-5" open={open}>
      <summary className="eyebrow flex cursor-pointer list-none items-center justify-between text-chrome">
        {title} <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
      </summary>
      <div className="mt-4 text-sm text-ash">{body}</div>
    </details>
  );

  const details = (
    <>
      <FabricSpecs product={p} />
      <div className="mt-10 border-b border-black/10">
        {acc("Details", <ul className="space-y-2">{p.details.map((d) => <li key={d}>— {d}</li>)}</ul>, true)}
        {acc("Care", <ul className="space-y-2">{p.care.map((c) => <li key={c}>— {c}</li>)}</ul>)}
        {acc(
          "Shipping & returns",
          <p>
            Free standard shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}. Free returns within {RETURN_DAYS} days on unworn items with tags attached.{" "}
            <Link href="/help/returns" className="text-chrome underline underline-offset-4">Returns policy</Link>
          </p>,
        )}
      </div>
    </>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ProductExperience product={p} header={header} details={details} />
      <CompleteTheLook product={p} />
      <ProductCarousel id="related-h" title="You might also like" products={related} />
      <RecentlyViewed current={p.slug} />
      <div className="h-16" />
    </>
  );
}
