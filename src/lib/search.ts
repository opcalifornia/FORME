import { activityLabel, categoryLabel, getCollection, products, subcategoryLabel, type Product } from "./products";

/** Words a shopper might type, per product (name, category, gender, colors, fabric, activity, collection). */
function haystack(p: Product) {
  return [
    p.name,
    categoryLabel[p.category],
    p.subcategory ? subcategoryLabel[p.subcategory] : "",
    p.gender === "unisex" ? "men women unisex" : p.gender === "men" ? "men mens man" : "women womens woman",
    p.type,
    getCollection(p.collection)?.name ?? "",
    p.fabric.name,
    p.activities.map((a) => activityLabel[a]).join(" "),
    p.colors.map((c) => c.name).join(" "),
    p.badges.includes("new") ? "new" : "",
  ]
    .join(" ")
    .toLowerCase();
}

const index = products.map((p) => ({ p, text: haystack(p) }));

/** Every query word must match (prefix-tolerant: "legging" finds "leggings", "hood" finds "hoodie"). */
export function searchProducts(q: string): Product[] {
  const words = q.toLowerCase().split(/[^a-z0-9"]+/).filter(Boolean).map((w) => w.replace(/s$/, ""));
  if (!words.length) return [];
  return index.filter(({ text }) => words.every((w) => text.includes(w))).map(({ p }) => p);
}

export const popularSearches = ["Leggings", "Hoodie", "Run", "Shorts", "Sports bra", "Joggers"];
