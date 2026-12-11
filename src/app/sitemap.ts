import type { MetadataRoute } from "next";
import { collections, genderCategories, products, subcategoryLabel } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority = 0.6) => ({ url: `${site.url}${path}`, changeFrequency: "weekly" as const, priority });
  return [
    u("", 1),
    ...["/new", "/new-arrivals", "/bestsellers", "/shop", "/men", "/women", "/accessories", "/collections"].map((p) => u(p, 0.9)),
    ...(["men", "women"] as const).flatMap((g) => ["all", ...genderCategories[g]].map((c) => u(`/${g}/${c}`, 0.8))),
    ...Object.keys(subcategoryLabel).map((s) => u(`/accessories/${s}`, 0.7)),
    ...collections.map((c) => u(`/collections/${c.slug}`, 0.8)),
    ...products.map((p) => u(`/product/${p.slug}`, 0.8)),
    ...["/help", "/help/order-status", "/help/shipping", "/help/returns", "/help/size-guide", "/help/faq", "/about", "/contact"].map((p) => u(p, 0.4)),
  ];
}
