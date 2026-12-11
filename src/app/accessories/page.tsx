import type { Metadata } from "next";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { accessoryLinks } from "@/lib/accessories";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Accessories", description: "Caps, beanies, bags and socks from FORME.", alternates: { canonical: "/accessories" } };

export default async function AccessoriesPage({ searchParams }: { searchParams: SP }) {
  return (
    <ProductListing
      title="Accessories"
      crumbs={[{ label: "Home", href: "/" }, { label: "Accessories" }]}
      products={products.filter((p) => p.category === "accessories")}
      hide={["gender", "category"]}
      quickLinks={accessoryLinks()}
      {...await listingState(searchParams)}
    />
  );
}
