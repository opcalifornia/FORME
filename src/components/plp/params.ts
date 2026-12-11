import type { SortKey } from "@/lib/products";
import { parseParams } from "./facets";

export type SP = Promise<Record<string, string | string[] | undefined>>;

/** Read filters + sort from the URL so the server renders the exact filtered page. */
export async function listingState(searchParams: SP, defaultSort: SortKey = "featured") {
  const { filters, sort } = parseParams(await searchParams);
  const raw = (await searchParams).sort;
  return { initialFilters: filters, initialSort: raw ? sort : defaultSort, defaultSort };
}
