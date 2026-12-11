import type { Metadata } from "next";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { isNew, products } from "@/lib/products";

export const metadata: Metadata = { title: "New Arrivals", description: "The latest FORME drops.", alternates: { canonical: "/new-arrivals" } };

export default async function NewArrivals({ searchParams }: { searchParams: SP }) {
  return (
    <ProductListing
      eyebrow="Just In"
      title="New Arrivals"
      description="Fresh from the lab: the newest pieces across run, training and off-duty."
      crumbs={[{ label: "Home", href: "/" }, { label: "New & Featured", href: "/new" }, { label: "New Arrivals" }]}
      products={products.filter(isNew)}
      {...await listingState(searchParams, "newest")}
    />
  );
}
