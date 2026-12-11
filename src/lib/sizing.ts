import type { Product } from "./products";

/**
 * Size charts (body measurements, inches). PLACEHOLDER values in standard athletic
 * ranges: confirm against your manufacturer's spec sheets before launch.
 */
export type Chart = {
  id: "men-tops" | "men-bottoms" | "women-tops" | "women-bottoms";
  title: string;
  /** measurement used by Find My Size */
  key: string;
  columns: string[]; // measurement names
  rows: { size: string; ranges: [number, number][] }[];
};

export const charts: Record<Chart["id"], Chart> = {
  "men-tops": {
    id: "men-tops",
    title: "Men’s tops & outerwear",
    key: "Chest",
    columns: ["Chest", "Waist"],
    rows: [
      { size: "XS", ranges: [[33, 35], [27, 28]] },
      { size: "S", ranges: [[35, 37], [29, 30]] },
      { size: "M", ranges: [[38, 40], [31, 33]] },
      { size: "L", ranges: [[41, 43], [34, 36]] },
      { size: "XL", ranges: [[44, 46], [37, 39]] },
      { size: "XXL", ranges: [[47, 49], [40, 42]] },
    ],
  },
  "men-bottoms": {
    id: "men-bottoms",
    title: "Men’s bottoms",
    key: "Waist",
    columns: ["Waist", "Hip"],
    rows: [
      { size: "S", ranges: [[29, 30], [36, 37]] },
      { size: "M", ranges: [[31, 33], [38, 40]] },
      { size: "L", ranges: [[34, 36], [41, 43]] },
      { size: "XL", ranges: [[37, 39], [44, 46]] },
      { size: "XXL", ranges: [[40, 42], [47, 49]] },
    ],
  },
  "women-tops": {
    id: "women-tops",
    title: "Women’s tops & bras",
    key: "Bust",
    columns: ["Bust", "Underbust"],
    rows: [
      { size: "XS", ranges: [[31, 32], [26, 27]] },
      { size: "S", ranges: [[33, 34], [28, 29]] },
      { size: "M", ranges: [[35, 36], [30, 31]] },
      { size: "L", ranges: [[37, 39], [32, 33]] },
      { size: "XL", ranges: [[40, 42], [34, 36]] },
    ],
  },
  "women-bottoms": {
    id: "women-bottoms",
    title: "Women’s bottoms",
    key: "Waist",
    columns: ["Waist", "Hip"],
    rows: [
      { size: "XS", ranges: [[24, 25], [34, 35]] },
      { size: "S", ranges: [[26, 27], [36, 37]] },
      { size: "M", ranges: [[28, 29], [38, 39]] },
      { size: "L", ranges: [[30, 32], [40, 42]] },
      { size: "XL", ranges: [[33, 35], [43, 45]] },
    ],
  },
};

export function chartFor(p: Product): Chart | null {
  if (p.sizes.length <= 1 || p.category === "accessories") return null;
  const women = p.gender === "women";
  const bottoms = ["shorts", "pants", "leggings"].includes(p.category);
  return charts[`${women ? "women" : "men"}-${bottoms ? "bottoms" : "tops"}`];
}

export type FitPref = "snug" | "true" | "relaxed";

/**
 * Size whose range contains the measurement (nearest if between/outside), shifted one
 * size for a snug/relaxed preference, clamped to sizes the product actually comes in.
 */
export function recommendSize(chart: Chart, inches: number, pref: FitPref, available: string[]) {
  const rows = chart.rows.filter((r) => available.includes(r.size));
  if (!rows.length || !Number.isFinite(inches)) return null;
  let best = 0;
  let bestDist = Infinity;
  rows.forEach((r, i) => {
    const [lo, hi] = r.ranges[0];
    const d = inches < lo ? lo - inches : inches > hi ? inches - hi : 0;
    // ties (measurement between two ranges) go to the larger size: a too-small garment is the worse miss
    if (d < bestDist || (d === bestDist && d > 0)) {
      best = i;
      bestDist = d;
    }
  });
  const shift = pref === "snug" ? -1 : pref === "relaxed" ? 1 : 0;
  const idx = Math.max(0, Math.min(rows.length - 1, best + shift));
  const outOfRange = bestDist > 2;
  return { size: rows[idx].size, outOfRange };
}

export const toCm = (inch: number) => Math.round(inch * 2.54);
