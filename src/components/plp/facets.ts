import {
  activities,
  activityLabel,
  categoryLabel,
  collections,
  sorts,
  subcategoryLabel,
  type Product,
  type SortKey,
} from "@/lib/products";

/** Filter state: facet key → selected values. Everything round-trips through the URL. */
export type Filters = Record<FacetKey, string[]>;
export type FacetKey = "gender" | "category" | "sub" | "size" | "color" | "activity" | "collection" | "price";

export type Facet = { key: FacetKey; label: string; options: { value: string; label: string; swatch?: string }[]; test: (p: Product, v: string) => boolean };

const priceBuckets = [
  { value: "under-50", label: "Under $50", test: (c: number) => c < 5000 },
  { value: "50-100", label: "$50 – $100", test: (c: number) => c >= 5000 && c <= 10000 },
  { value: "over-100", label: "Over $100", test: (c: number) => c > 10000 },
];

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "S/M", "L/XL", "One Size"];

/** Build the facets that are meaningful for this set of products (no empty groups). */
export function buildFacets(base: Product[], hide: FacetKey[] = []): Facet[] {
  const uniq = <T,>(xs: T[]) => [...new Set(xs)];
  const colors = new Map<string, { name: string; hex: string }>();
  base.forEach((p) => p.colors.forEach((c) => colors.set(c.slug, c)));

  const facets: Facet[] = [
    {
      key: "gender",
      label: "Gender",
      options: (["men", "women"] as const).filter((g) => base.some((p) => p.gender === g || p.gender === "unisex")).map((g) => ({ value: g, label: g === "men" ? "Men" : "Women" })),
      test: (p, v) => p.gender === v || p.gender === "unisex",
    },
    {
      key: "category",
      label: "Category",
      options: uniq(base.map((p) => p.category)).map((c) => ({ value: c, label: categoryLabel[c] })),
      test: (p, v) => p.category === v,
    },
    {
      key: "sub",
      label: "Type",
      options: uniq(base.flatMap((p) => (p.subcategory ? [p.subcategory] : []))).map((s) => ({ value: s, label: subcategoryLabel[s] })),
      test: (p, v) => p.subcategory === v,
    },
    {
      key: "size",
      label: "Size",
      options: uniq(base.flatMap((p) => p.sizes))
        .sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b))
        .map((s) => ({ value: s, label: s })),
      test: (p, v) => p.sizes.includes(v),
    },
    {
      key: "color",
      label: "Color",
      options: [...colors].map(([slug, c]) => ({ value: slug, label: c.name, swatch: c.hex })),
      test: (p, v) => p.colors.some((c) => c.slug === v),
    },
    {
      key: "activity",
      label: "Activity",
      options: activities.filter((a) => base.some((p) => p.activities.includes(a))).map((a) => ({ value: a, label: activityLabel[a] })),
      test: (p, v) => p.activities.includes(v as never),
    },
    {
      key: "collection",
      label: "Collection",
      options: collections.filter((c) => base.some((p) => p.collection === c.slug)).map((c) => ({ value: c.slug, label: c.name })),
      test: (p, v) => p.collection === v,
    },
    {
      key: "price",
      label: "Price",
      options: priceBuckets.filter((b) => base.some((p) => b.test(p.price))).map(({ value, label }) => ({ value, label })),
      test: (p, v) => !!priceBuckets.find((b) => b.value === v)?.test(p.price),
    },
  ];
  // A facet with one option can't narrow anything: drop it, and any the page fixes.
  return facets.filter((f) => !hide.includes(f.key) && f.options.length > 1);
}

export const emptyFilters = (): Filters => ({ gender: [], category: [], sub: [], size: [], color: [], activity: [], collection: [], price: [] });

/** OR within a facet, AND across facets (the convention shoppers expect). */
export function applyFilters(base: Product[], facets: Facet[], f: Filters, except?: FacetKey) {
  return base.filter((p) =>
    facets.every((fc) => fc.key === except || !f[fc.key].length || f[fc.key].some((v) => fc.test(p, v))),
  );
}

export function parseParams(sp: Record<string, string | string[] | undefined>) {
  const f = emptyFilters();
  for (const k of Object.keys(f) as FacetKey[]) {
    const raw = sp[k];
    const s = Array.isArray(raw) ? raw.join(",") : raw;
    if (s) f[k] = s.split(",").filter(Boolean);
  }
  const sortRaw = String(sp.sort ?? "");
  const sort: SortKey = sortRaw in sorts ? (sortRaw as SortKey) : "featured";
  return { filters: f, sort };
}

export function toQuery(f: Filters, sort: SortKey, defaultSort: SortKey) {
  const q = new URLSearchParams();
  (Object.keys(f) as FacetKey[]).forEach((k) => f[k].length && q.set(k, f[k].join(",")));
  if (sort !== defaultSort) q.set("sort", sort);
  const s = q.toString();
  return s ? `?${s}` : "";
}
