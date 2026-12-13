import { categoryLabel, collections, genderCategories, subcategoryLabel } from "./products";

/**
 * Site map. One source for the desktop mega menu, the mobile drill-down menu and the
 * footer, so adding a category or collection updates every surface.
 */
export type NavLink = { label: string; href: string };
export type NavColumn = { title: string; links: NavLink[] };
export type NavSection = { key: string; label: string; href: string; columns: NavColumn[]; promo?: { label: string; title: string; href: string; image: string } };

const collectionLinks: NavLink[] = collections.map((c) => ({ label: c.name, href: `/collections/${c.slug}` }));

const genderSection = (g: "men" | "women", label: string, promo: NavSection["promo"]): NavSection => ({
  key: g,
  label,
  href: `/${g}`,
  columns: [
    {
      title: "Featured",
      links: [
        { label: "New Arrivals", href: `/${g}/all?sort=newest` },
        { label: "Best Sellers", href: `/${g}/all?sort=bestselling` },
        { label: `Shop All ${label}`, href: `/${g}/all` },
      ],
    },
    {
      title: "Clothing",
      links: genderCategories[g].filter((c) => c !== "accessories").map((c) => ({ label: categoryLabel[c], href: `/${g}/${c}` })),
    },
    {
      title: "Shop by Activity",
      links: (g === "men" ? ["train", "run", "everyday"] : ["train", "run", "yoga", "everyday"]).map((a) => ({
        label: a[0].toUpperCase() + a.slice(1),
        href: `/${g}/all?activity=${a}`,
      })),
    },
    { title: "Accessories", links: [{ label: "Headwear", href: "/accessories/headwear" }, { label: "Bags", href: "/accessories/bags" }, { label: "Socks", href: "/accessories/socks" }] },
  ],
  promo,
});

export const NAV: NavSection[] = [
  {
    key: "shop",
    label: "Shop",
    href: "/shop",
    columns: [
      {
        title: "Featured",
        links: [
          { label: "New Arrivals", href: "/new-arrivals" },
          { label: "Best Sellers", href: "/bestsellers" },
          { label: "New & Featured", href: "/new" },
          { label: "Shop All", href: "/shop" },
        ],
      },
      { title: "Collections", links: [...collectionLinks, { label: "All Collections", href: "/collections" }] },
      {
        title: "Shop by Activity",
        links: ["train", "run", "yoga", "everyday"].map((a) => ({ label: a[0].toUpperCase() + a.slice(1), href: `/shop?activity=${a}` })),
      },
      { title: "Shop by Gender", links: [{ label: "Women", href: "/women" }, { label: "Men", href: "/men" }, { label: "Accessories", href: "/accessories" }] },
    ],
    promo: { label: "Just In", title: "Aero Run", href: "/collections/aero", image: "aero-run-jacket" },
  },
  genderSection("women", "Women", { label: "Bestseller", title: "High-Rise Leggings", href: "/product/high-rise-leggings", image: "high-rise-leggings" }),
  genderSection("men", "Men", { label: "Bestseller", title: "Zip Hoodie Jacket", href: "/product/zip-hoodie-jacket", image: "zip-hoodie-jacket" }),
  {
    key: "accessories",
    label: "Accessories",
    href: "/accessories",
    columns: [
      { title: "Accessories", links: (Object.keys(subcategoryLabel) as (keyof typeof subcategoryLabel)[]).map((s) => ({ label: subcategoryLabel[s], href: `/accessories/${s}` })) },
      { title: "Featured", links: [{ label: "Shop All Accessories", href: "/accessories" }, { label: "New Accessories", href: "/accessories?sort=newest" }] },
    ],
    promo: { label: "Just In", title: "Training Backpack", href: "/product/training-backpack", image: "training-backpack" },
  },
  { key: "story", label: "Our Story", href: "/about", columns: [] },
];

export const SECONDARY: NavLink[] = [
  { label: "Help", href: "/help" },
  { label: "Order Status", href: "/help/order-status" },
  { label: "Shipping & Delivery", href: "/help/shipping" },
  { label: "Returns", href: "/help/returns" },
  { label: "Size Guide", href: "/help/size-guide" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER: NavColumn[] = [
  { title: "Shop", links: [{ label: "Women", href: "/women" }, { label: "Men", href: "/men" }, { label: "Accessories", href: "/accessories" }, { label: "New Arrivals", href: "/new-arrivals" }, { label: "Best Sellers", href: "/bestsellers" }] },
  { title: "Support", links: [{ label: "FAQ", href: "/help/faq" }, { label: "Shipping", href: "/help/shipping" }, { label: "Returns", href: "/help/returns" }, { label: "Size Guide", href: "/help/size-guide" }, { label: "Contact", href: "/contact" }] },
  { title: "About", links: [{ label: "Our Story", href: "/about" }, { label: "Collections", href: "/collections" }, { label: "Order Status", href: "/help/order-status" }] },
];
