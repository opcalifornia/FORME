import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { collections, getCollection, getProduct, productImage, products } from "@/lib/products";

type Params = Promise<{ slug: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = getCollection((await params).slug);
  return c ? { title: `${c.name} Collection`, description: c.description, alternates: { canonical: `/collections/${c.slug}` } } : {};
}

export default async function CollectionPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const hero = getProduct(c.hero)!;
  const others = collections.filter((x) => x.slug !== c.slug);
  return (
    <>
      <section className="concrete relative overflow-hidden">
        <div className="mx-auto grid max-w-[1600px] items-center gap-6 px-4 pb-10 pt-28 sm:px-6 lg:grid-cols-2 lg:px-10 lg:pb-16 lg:pt-32">
          <div>
            <p className="eyebrow">Collection · {c.tagline}</p>
            <h1 className="display metal mt-4 text-[clamp(2.6rem,9vw,6.5rem)]">{c.name}</h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ash sm:text-base">{c.description}</p>
            <ul className="mt-8 flex flex-wrap gap-2 text-xs">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/collections/${o.slug}`} className="block rounded-full px-4 py-2 uppercase tracking-[0.14em] text-chrome/70 ring-1 ring-inset ring-black/15 hover:text-chrome">{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-square w-[min(80vw,480px)]">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
            <Image src={productImage(hero)} alt={hero.name} fill priority sizes="(min-width:1024px) 480px, 80vw" className="object-contain" />
          </div>
        </div>
      </section>
      <ProductListing
        title={`Shop ${c.name}`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: c.name }]}
        products={products.filter((p) => p.collection === c.slug)}
        hide={["collection"]}
        {...await listingState(searchParams)}
      />
    </>
  );
}
