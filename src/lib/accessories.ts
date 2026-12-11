import { subcategoryLabel } from "./products";

export const accessoryLinks = (active?: string) => [
  { label: "All", href: "/accessories", active: !active },
  ...(Object.keys(subcategoryLabel) as (keyof typeof subcategoryLabel)[]).map((s) => ({ label: subcategoryLabel[s], href: `/accessories/${s}`, active: active === s })),
];
