import type { Metadata } from "next";
import Link from "next/link";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { popularSearches, searchProducts } from "@/lib/search";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = String(sp.q ?? "").slice(0, 80);
  const results = searchProducts(q);
  if (!results.length)
    return (
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <p className="eyebrow">Search</p>
        <h1 className="display metal mt-3 text-3xl sm:text-5xl">{q ? `No results for “${q}”` : "Search FORME"}</h1>
        <p className="mt-6 text-sm text-ash">Try a different word, or one of these:</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {popularSearches.map((s) => (
            <li key={s}><Link href={`/search?q=${encodeURIComponent(s)}`} className="block rounded-full px-4 py-2 text-sm ring-1 ring-inset ring-white/15 hover:ring-white/40">{s}</Link></li>
          ))}
        </ul>
      </div>
    );
  return (
    <ProductListing
      eyebrow="Search results"
      title={`“${q}”`}
      crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      products={results}
      {...await listingState(searchParams)}
    />
  );
}
