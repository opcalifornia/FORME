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
};

export const products = data as Product[];
export const categories = ["all", "outerwear", "tops", "bottoms", "accessories"] as const;
export type Category = (typeof categories)[number];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (cents: number, currency = "usd") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0 }).format(cents / 100);

export const frameUrl = (folder: string, i: number) => `${folder}/${String(i + 1).padStart(3, "0")}.webp`;
