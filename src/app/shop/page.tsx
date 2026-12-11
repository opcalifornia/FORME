import type { Metadata } from "next";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Shop every FORME piece: training tops, hoodies and jackets, shorts, joggers, leggings, sports bras and accessories.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  return (
    <ProductListing
      title="Shop All"
      crumbs={[{ label: "Home", href: "/" }, { label: "Shop All" }]}
      products={products}
      quickLinks={[
        { label: "Men", href: "/men/all" },
        { label: "Women", href: "/women/all" },
        { label: "Accessories", href: "/accessories" },
        { label: "New Arrivals", href: "/new-arrivals" },
        { label: "Best Sellers", href: "/bestsellers" },
      ]}
      {...await listingState(searchParams)}
    />
  );
}
