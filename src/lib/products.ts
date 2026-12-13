import data from "@/data/products.json";

export type Color = { slug: string; name: string; hex: string };
export type Gender = "men" | "women" | "unisex";
export type CategorySlug = "tops" | "sports-bras" | "hoodies-jackets" | "shorts" | "pants" | "leggings" | "accessories";
export type Badge = "new" | "bestseller";

export type Product = {
  slug: string;
  name: string;
  gender: Gender;
  category: CategorySlug;
  subcategory?: "headwear" | "bags" | "socks";
  /** silhouette, used by placeholder imagery */
  type: string;
  collection: CollectionSlug;
  price: number; // minor units (cents)
  currency: string;
  sizes: string[];
  colors: Color[];
  spin: string; // folder under /public, e.g. /spins/cap
  frames: number;
  featured: boolean;
  /** merchandising flags: set these for real */
  badges: Badge[];
  releasedAt: string; // ISO date, drives "Newest"
  rank: number; // lower = more popular, drives "Best sellers" (placeholder ranking)
  description: string;
  details: string[];
  fit: string;
  fitNote: string;
  activities: Activity[];
  fabric: { name: string; composition: string; weight: string; stretch: string; feel: string };
  /** squat-proof / non-sheer, for leggings & bras */
  opaque?: boolean;
  support?: "Light" | "Medium" | "High";
  care: string[];
  /** slugs for "Complete the look" */
  pairsWith: string[];
};

export const activities = ["train", "run", "yoga", "everyday"] as const;
export type Activity = (typeof activities)[number];
export const activityLabel: Record<Activity, string> = { train: "Train", run: "Run", yoga: "Yoga", everyday: "Everyday" };

export const products = data as Product[];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/* ── Taxonomy ─────────────────────────────────────────────────────────── */

export const categoryLabel: Record<CategorySlug, string> = {
  tops: "Tops & T-Shirts",
  "sports-bras": "Sports Bras",
  "hoodies-jackets": "Hoodies & Jackets",
  shorts: "Shorts",
  pants: "Pants & Joggers",
  leggings: "Leggings",
  accessories: "Accessories",
};

export const genderCategories: Record<"men" | "women", CategorySlug[]> = {
  men: ["tops", "hoodies-jackets", "shorts", "pants", "accessories"],
  women: ["sports-bras", "leggings", "tops", "shorts", "hoodies-jackets", "pants", "accessories"],
};

export const subcategoryLabel = { headwear: "Headwear", bags: "Bags", socks: "Socks" } as const;

/** Unisex pieces appear in both men's and women's views. */
export const inGender = (p: Product, g: "men" | "women") => p.gender === g || p.gender === "unisex";

export type CollectionSlug = "core" | "aero" | "sculpt" | "offduty";
export type Collection = { slug: CollectionSlug; name: string; tagline: string; description: string; hero: string };
export const collections: Collection[] = [
  {
    slug: "core",
    name: "Core Training",
    tagline: "The everyday uniform",
    description: "Lightweight, stretch-woven essentials for lifting, conditioning and everything between sessions.",
    hero: "zip-hoodie-jacket",
  },
  {
    slug: "aero",
    name: "Aero Run",
    tagline: "Built for the long way home",
    description: "Ultralight, ventilated and reflective. Run kit engineered to disappear on you.",
    hero: "aero-run-jacket",
  },
  {
    slug: "sculpt",
    name: "Sculpt",
    tagline: "Second-skin, all session",
    description: "A buttery, compressive, squat-proof knit for studio, strength and street.",
    hero: "high-rise-leggings",
  },
  {
    slug: "offduty",
    name: "Off-Duty",
    tagline: "Recovery, worn well",
    description: "Heavyweight fleece and relaxed cuts for the hours after the work is done.",
    hero: "heavyweight-hoodie",
  },
];
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

/* ── Imagery (placeholders until real photography; same paths for real files) ── */

export type View = "front" | "back";
export const productImage = (p: Product, color = p.colors[0].slug, view: View = "front") => `/products/${p.slug}/${color}-${view}.webp`;
export const frameUrl = (folder: string, i: number) => `${folder}/${String(i + 1).padStart(3, "0")}.webp`;

/* ── Merchandising helpers ─────────────────────────────────────────────── */

export const isNew = (p: Product) => p.badges.includes("new");
export const isBestseller = (p: Product) => p.badges.includes("bestseller");
export const badgeLabel: Record<Badge, string> = { new: "Just In", bestseller: "Bestseller" };

export const sorts = {
  featured: { label: "Featured", fn: (a: Product, b: Product) => Number(b.featured) - Number(a.featured) || a.rank - b.rank },
  newest: { label: "Newest", fn: (a: Product, b: Product) => b.releasedAt.localeCompare(a.releasedAt) },
  bestselling: { label: "Best sellers", fn: (a: Product, b: Product) => a.rank - b.rank },
  "price-asc": { label: "Price: Low to High", fn: (a: Product, b: Product) => a.price - b.price },
  "price-desc": { label: "Price: High to Low", fn: (a: Product, b: Product) => b.price - a.price },
} as const;
export type SortKey = keyof typeof sorts;

export const formatPrice = (cents: number, currency = "usd") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0 }).format(cents / 100);

/** Store policy, shared by announcement bar, bag and PDP. */
export const FREE_SHIPPING_THRESHOLD = 7500; // cents ($75, per the homepage design)
export const RETURN_DAYS = 30;
/** PLACEHOLDER shipping rates (cents): set these to your real carrier pricing. */
export const SHIPPING = { standard: 800, express: 2000 };
