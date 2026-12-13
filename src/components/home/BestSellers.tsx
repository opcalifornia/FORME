import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { isBestseller, products, sorts } from "@/lib/products";

export function BestSellers() {
  const list = products.filter(isBestseller).sort(sorts.bestselling.fn).slice(0, 5);
  return (
    <section aria-labelledby="best-h" className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex items-center gap-6">
        <span aria-hidden className="h-px flex-1 bg-black/15" />
        <h2 id="best-h" className="display text-lg sm:text-xl">Best sellers</h2>
        <span aria-hidden className="h-px flex-1 bg-black/15" />
      </div>
      <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {list.map((p) => (
          <div key={p.slug} className="w-[62vw] shrink-0 snap-start sm:w-auto">
            <ProductCard product={p} variant="centered" />
          </div>
        ))}
      </div>
      <p className="mt-8 text-center">
        <Link href="/bestsellers" className="text-xs font-medium uppercase tracking-[0.14em] underline underline-offset-8 hover:text-black">Shop all best sellers</Link>
      </p>
    </section>
  );
}
