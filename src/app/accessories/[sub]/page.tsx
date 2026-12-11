import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductListing } from "@/components/plp/ProductListing";
import { listingState, type SP } from "@/components/plp/params";
import { products, subcategoryLabel } from "@/lib/products";
import { accessoryLinks } from "@/lib/accessories";

type Sub = keyof typeof subcategoryLabel;
type Params = Promise<{ sub: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(subcategoryLabel).map((sub) => ({ sub }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { sub } = await params;
  const label = subcategoryLabel[sub as Sub];
  return label ? { title: label, alternates: { canonical: `/accessories/${sub}` } } : {};
}

export default async function SubPage({ params, searchParams }: { params: Params; searchParams: SP }) {
  const { sub } = await params;
  if (!(sub in subcategoryLabel)) notFound();
  return (
    <ProductListing
      title={subcategoryLabel[sub as Sub]}
      crumbs={[{ label: "Home", href: "/" }, { label: "Accessories", href: "/accessories" }, { label: subcategoryLabel[sub as Sub] }]}
      products={products.filter((p) => p.subcategory === sub)}
      hide={["gender", "category", "sub"]}
      quickLinks={accessoryLinks(sub)}
      {...await listingState(searchParams)}
    />
  );
}
