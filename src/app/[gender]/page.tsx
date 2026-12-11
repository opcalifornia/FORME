import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CollectionGrid } from "@/components/CollectionCards";
import { ProductCarousel } from "@/components/ProductCarousel";
import {
  activities,
  activityLabel,
  categoryLabel,
  collections,
  genderCategories,
  getProduct,
  inGender,
  isBestseller,
  isNew,
  productImage,
  products,
  sorts,
} from "@/lib/products";

type G = "men" | "women";
type Params = Promise<{ gender: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => [{ gender: "men" }, { gender: "women" }];

const copy: Record<G, { title: string; line: string; hero: string; intro: string }> = {
  men: {
    title: "Men",
    line: "Built for the work",
    hero: "zip-hoodie-jacket",
    intro: "Training tops, shells and shorts engineered for lifting, running and everything in between.",
  },
  women: {
    title: "Women",
    line: "Second-skin strong",
    hero: "high-rise-leggings",
    intro: "Sculpting leggings, supportive bras and layers made to move from studio to street.",
  },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { gender } = await params;
  if (gender !== "men" && gender !== "women") return {};
  const c = copy[gender];
  return { title: `${c.title}’s Training Apparel`, description: c.intro, alternates: { canonical: `/${gender}` } };
}

export default async function GenderLanding({ params }: { params: Params }) {
  const { gender } = await params;
  if (gender !== "men" && gender !== "women") notFound();
  const g = gender as G;
  const c = copy[g];
  const hero = getProduct(c.hero)!;
  const mine = products.filter((p) => inGender(p, g));
  const fresh = mine.filter(isNew).sort(sorts.newest.fn);
  const best = mine.filter(isBestseller).sort(sorts.bestselling.fn);
  const cats = genderCategories[g];
  const myCollections = collections.filter((col) => mine.some((p) => p.collection === col.slug && p.gender === g)).map((col) => col.slug);

  return (
    <>
      {/* Hero: giant metal word behind the product, as on the home page */}
      <section className="relative flex min-h-[86svh] flex-col items-center justify-center overflow-hidden px-6 pb-14 pt-28 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_45%,rgba(255,255,255,0.08),transparent_70%)]" />
        <p className="eyebrow relative">{c.line}</p>
        <h1 className="display metal pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 text-[clamp(5rem,30vw,22rem)] leading-none">
          {c.title}
        </h1>
        <div className="relative mt-6 aspect-square w-[min(72vw,52svh,520px)]">
          <Image src={productImage(hero)} alt={hero.name} fill priority sizes="(min-width:768px) 520px, 72vw" className="object-contain" />
        </div>
        <p className="relative mt-6 max-w-md text-sm text-ash">{c.intro}</p>
        <div className="relative mt-6 flex gap-3">
          <Link href={`/${g}/all`} className="pill">Shop all</Link>
          <Link href={`/${g}/all?sort=newest`} className="pill pill-ghost">New arrivals</Link>
        </div>
      </section>

      {/* Shop by category */}
      <section aria-labelledby="cat-h" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
        <p className="eyebrow">Shop by category</p>
        <h2 id="cat-h" className="display metal mt-3 text-2xl sm:text-4xl">{c.title}&rsquo;s essentials</h2>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {cats.map((cat) => {
            const list = mine.filter((p) => p.category === cat).sort(sorts.bestselling.fn);
            const rep = list.find((p) => p.gender === g) ?? list[0];
            if (!rep) return null;
            return (
              <li key={cat}>
                <Link href={`/${g}/${cat}`} className="concrete group relative block aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-inset ring-white/5 transition hover:ring-white/20">
                  <Image src={productImage(rep)} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-contain p-[16%] transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4">
                    <span className="block text-sm text-chrome sm:text-base">{categoryLabel[cat]}</span>
                    <span className="text-xs text-ash">{list.length} {list.length === 1 ? "style" : "styles"}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ProductCarousel id="new-h" eyebrow="Just in" title="New arrivals" products={fresh} href={`/${g}/all?sort=newest`} />
      <ProductCarousel id="best-h" eyebrow="Most loved" title="Best sellers" products={best} href={`/${g}/all?sort=bestselling`} />

      {/* Shop by activity */}
      <section aria-labelledby="act-h" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 lg:px-10">
        <p className="eyebrow">Shop by activity</p>
        <h2 id="act-h" className="display metal mt-3 text-2xl sm:text-4xl">How do you move?</h2>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {activities
            .filter((a) => mine.some((p) => p.activities.includes(a)))
            .map((a) => (
              <li key={a}>
                <Link href={`/${g}/all?activity=${a}`} className="concrete flex aspect-[16/10] flex-col justify-end rounded-xl p-5 ring-1 ring-inset ring-white/5 transition hover:ring-white/20">
                  <span className="display metal text-[clamp(1rem,4.6vw,2.2rem)]">{activityLabel[a]}</span>
                  <span className="mt-1 text-xs text-ash">{mine.filter((p) => p.activities.includes(a)).length} pieces</span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="col-h" className="mx-auto max-w-[1600px] px-4 pb-24 pt-14 sm:px-6 lg:px-10">
        <p className="eyebrow">Collections</p>
        <h2 id="col-h" className="display metal mb-8 mt-3 text-2xl sm:text-4xl">Shop the collections</h2>
        <CollectionGrid only={myCollections} />
      </section>
    </>
  );
}
