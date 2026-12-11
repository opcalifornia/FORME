import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { categoryLabel, genderCategories, inGender, products, type CategorySlug } from "@/lib/products";

type G = "men" | "women";
type Params = Promise<{ gender: string; category: string }>;
const GL: Record<G, string> = { men: "Men’s", women: "Women’s" };

export const dynamicParams = false;
export function generateStaticParams() {
  return (["men", "women"] as const).flatMap((g) => ["all", ...genderCategories[g]].map((c) => ({ gender: g, category: c })));
}

function resolve(gender: string, category: string) {
  if (gender !== "men" && gender !== "women") return null;
  const g = gender as G;
  if (category !== "all" && !genderCategories[g].includes(category as CategorySlug)) return null;
  return { g, c: category as CategorySlug | "all" };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { gender, category } = await params;
  const r = resolve(gender, category);
  if (!r) return {};
  const name = r.c === "all" ? `${GL[r.g]} Clothing & Accessories` : `${GL[r.g]} ${categoryLabel[r.c]}`;
  return { title: name, description: `Shop ${name.toLowerCase()} from FORME.`, alternates: { canonical: `/${r.g}/${r.c}` } };
}

export default async function GenderCategoryPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const { gender, category } = await params;
  const r = resolve(gender, category);
  if (!r) notFound();
  const { g, c } = r;
  const list = products.filter((p) => inGender(p, g) && (c === "all" || p.category === c));
  const label = g === "men" ? "Men" : "Women";
  return (
    <ProductListing
      title={c === "all" ? `Shop All ${label}` : `${GL[g]} ${categoryLabel[c]}`}
      crumbs={[{ label: "Home", href: "/" }, { label, href: `/${g}` }, { label: c === "all" ? "Shop All" : categoryLabel[c] }]}
      products={list}
      hide={c === "all" ? ["gender"] : ["gender", "category"]}
      quickLinks={[{ label: "All", href: `/${g}/all`, active: c === "all" }, ...genderCategories[g].map((x) => ({ label: categoryLabel[x], href: `/${g}/${x}`, active: x === c }))]}
      {...await listingState(searchParams)}
    />
  );
}
