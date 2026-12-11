import Image from "next/image";
import Link from "next/link";
import { collections, getProduct, productImage, products, type Collection } from "@/lib/products";

export function CollectionCard({ c, size = "md" }: { c: Collection; size?: "md" | "lg" }) {
  const hero = getProduct(c.hero)!;
  const n = products.filter((p) => p.collection === c.slug).length;
  return (
    <Link
      href={`/collections/${c.slug}`}
      className={`concrete group relative block overflow-hidden rounded-xl ring-1 ring-inset ring-white/5 transition hover:ring-white/20 ${size === "lg" ? "aspect-[4/5] sm:aspect-[16/10]" : "aspect-[4/5]"}`}
    >
      <Image src={productImage(hero)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain p-[14%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-ash">{c.tagline} · {n} pieces</p>
        <h3 className="display metal mt-2 text-[clamp(1.6rem,5vw,3rem)]">{c.name}</h3>
        <span className="pill mt-5 px-5 py-2.5 text-[0.65rem]">Shop collection</span>
      </div>
    </Link>
  );
}

export function CollectionGrid({ only }: { only?: string[] }) {
  const list = only ? collections.filter((c) => only.includes(c.slug)) : collections;
  return (
    <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
      {list.map((c) => (
        <CollectionCard key={c.slug} c={c} />
      ))}
    </div>
  );
}
