import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { activities, activityLabel, categories, products, type Activity, type Category } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop FORME training apparel: jackets, tees, shorts, leggings, sports bras and caps.",
  alternates: { canonical: "/shop" },
};

const genders = ["all", "men", "women"] as const;

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const category = (categories as readonly string[]).includes(String(sp.category)) ? (sp.category as Category) : "all";
  const gender = (genders as readonly string[]).includes(String(sp.gender)) ? (sp.gender as (typeof genders)[number]) : "all";

  const activity = (activities as readonly string[]).includes(String(sp.activity)) ? (sp.activity as Activity) : null;

  const list = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!activity || p.activities.includes(activity)) &&
      // unisex pieces show in both men's and women's views
      (gender === "all" || p.gender === gender || p.gender === "unisex"),
  );

  const href = (next: { category?: string; gender?: string; activity?: string | null }) => {
    const q = new URLSearchParams();
    const c = next.category ?? category;
    const g = next.gender ?? gender;
    const a = next.activity === undefined ? activity : next.activity;
    if (c !== "all") q.set("category", c);
    if (g !== "all") q.set("gender", g);
    if (a) q.set("activity", a);
    const s = q.toString();
    return s ? `/shop?${s}` : "/shop";
  };

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
      active ? "bg-chrome text-ink" : "text-chrome/70 ring-1 ring-inset ring-white/15 hover:text-white"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6">
      <p className="eyebrow px-1">
        {gender === "all" ? "All" : gender === "men" ? "Men" : "Women"}
        {activity && ` · ${activityLabel[activity]}`}
      </p>
      <h1 className="display metal mt-3 px-1 text-4xl sm:text-6xl">Shop</h1>

      <nav aria-label="Filter" className="mt-8 space-y-3">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]" aria-label="Category">
          {categories.map((c) => (
            <li key={c}>
              <Link href={href({ category: c })} className={chip(c === category)} aria-current={c === category ? "page" : undefined} scroll={false}>
                {c === "all" ? "All" : c}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]" aria-label="Activity">
          {[null, ...activities].map((a) => (
            <li key={a ?? "any"}>
              <Link href={href({ activity: a })} scroll={false} aria-current={a === activity ? "page" : undefined} className={chip(a === activity)}>
                {a ? activityLabel[a] : "Any activity"}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex gap-4 px-1 text-xs uppercase tracking-[0.14em]" aria-label="Collection">
          {genders.map((g) => (
            <li key={g}>
              <Link
                href={href({ gender: g })}
                scroll={false}
                aria-current={g === gender ? "page" : undefined}
                className={g === gender ? "text-white underline underline-offset-8" : "text-ash hover:text-white"}
              >
                {g === "all" ? "Everyone" : g}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <h2 className="sr-only">Products</h2>
      <p className="mt-8 px-1 text-xs text-ash" aria-live="polite">
        {list.length} {list.length === 1 ? "product" : "products"}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 2} />
        ))}
      </div>
      {!list.length && (
        <p className="mt-10 text-sm text-ash">
          Nothing here yet. <Link href="/shop" className="underline">See everything</Link>.
        </p>
      )}
    </div>
  );
}
