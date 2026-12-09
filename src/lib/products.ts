import data from "@/data/products.json";

export type Color = { name: string; hex: string };
export type Product = {
  slug: string;
  name: string;
  category: "outerwear" | "tops" | "bottoms" | "accessories";
  gender: "men" | "women" | "unisex";
  price: number; // minor units (cents)
  currency: string;
  sizes: string[];
  colors: Color[];
  images: string[];
  spin: string; // folder under /public, e.g. /spins/cap
  frames: number;
  featured: boolean;
  description: string;
  details: string[];
  fit: "Tight" | "Athletic" | "Regular" | "Relaxed" | "Adjustable";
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
export const categories = ["all", "outerwear", "tops", "bottoms", "accessories"] as const;
export type Category = (typeof categories)[number];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (cents: number, currency = "usd") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0 }).format(cents / 100);

export const frameUrl = (folder: string, i: number) => `${folder}/${String(i + 1).padStart(3, "0")}.webp`;

/** Store policy, shared by announcement bar, bag and PDP. */
export const FREE_SHIPPING_THRESHOLD = 10000; // cents
export const RETURN_DAYS = 30;
/** PLACEHOLDER shipping rates (cents): set these to your real carrier pricing. */
export const SHIPPING = { standard: 800, express: 2000 };
