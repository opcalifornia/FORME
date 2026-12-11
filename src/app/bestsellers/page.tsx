import type { Metadata } from "next";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { isBestseller, products } from "@/lib/products";

export const metadata: Metadata = { title: "Best Sellers", description: "The FORME pieces people come back for.", alternates: { canonical: "/bestsellers" } };

export default async function Bestsellers({ searchParams }: { searchParams: SP }) {
  return (
    <ProductListing
      eyebrow="Most loved"
      title="Best Sellers"
      description="The pieces people come back for, again and again."
      crumbs={[{ label: "Home", href: "/" }, { label: "New & Featured", href: "/new" }, { label: "Best Sellers" }]}
      products={products.filter(isBestseller)}
      {...await listingState(searchParams, "bestselling")}
    />
  );
}
