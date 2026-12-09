import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export function Featured() {
  const featured = products.filter((p) => p.featured);
  return (
    <section aria-labelledby="featured-h" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="flex items-end justify-between gap-4 px-1">
        <div>
          <p className="eyebrow">Featured</p>
          <h2 id="featured-h" className="display metal mt-3 text-3xl sm:text-5xl">The essentials</h2>
        </div>
        <Link href="/shop" className="eyebrow shrink-0 text-chrome hover:text-white">View all</Link>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
