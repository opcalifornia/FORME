"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Dialog } from "@/components/Dialog";
import { CloseIcon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { sorts, type Product, type SortKey } from "@/lib/products";
import { applyFilters, buildFacets, emptyFilters, toQuery, type Facet, type FacetKey, type Filters } from "./facets";

export type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: Crumb[];
  products: Product[];
  /** facets the page already fixes (e.g. gender on /men) */
  hide?: FacetKey[];
  initialFilters?: Filters;
  initialSort?: SortKey;
  defaultSort?: SortKey;
  /** quick links under the title (sub-categories) */
  quickLinks?: { label: string; href: string; active?: boolean }[];
};

/**
 * Nike/Adidas-style product listing: sticky toolbar, collapsible desktop sidebar,
 * mobile "Filter & Sort" drawer, removable chips, counts per option, URL-synced state.
 */
export function ProductListing({
  title,
  eyebrow,
  description,
  crumbs = [],
  products,
  hide = [],
  initialFilters,
  initialSort,
  defaultSort = "featured",
  quickLinks,
}: Props) {
  const facets = useMemo(() => buildFacets(products, hide), [products, hide]);
  const [filters, setFilters] = useState<Filters>(initialFilters ?? emptyFilters());
  const [sort, setSort] = useState<SortKey>(initialSort ?? defaultSort);
  const [sidebar, setSidebar] = useState(true);
  const [drawer, setDrawer] = useState(false);

  // Keep the URL shareable without a server round-trip.
  useEffect(() => {
    const url = `${window.location.pathname}${toQuery(filters, sort, defaultSort)}`;
    if (url !== window.location.pathname + window.location.search) window.history.replaceState(null, "", url);
  }, [filters, sort, defaultSort]);

  const list = useMemo(() => [...applyFilters(products, facets, filters)].sort(sorts[sort].fn), [products, facets, filters, sort]);

  const toggle = (k: FacetKey, v: string) =>
    setFilters((f) => ({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] }));
  const clear = () => setFilters(emptyFilters());
  const chips = facets.flatMap((fc) => filters[fc.key].map((v) => ({ k: fc.key, v, label: fc.options.find((o) => o.value === v)?.label ?? v })));

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-6 lg:px-10">
      {crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="text-xs text-ash">
          <ol className="flex flex-wrap gap-1.5">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {c.href ? <Link href={c.href} className="hover:text-chrome">{c.label}</Link> : <span aria-current="page" className="text-chrome/80">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
      <h1 className="display mt-3 text-3xl sm:text-5xl">
        <span className="metal">{title}</span> <span className="align-middle text-base font-normal tracking-normal text-ash sm:text-lg">({list.length})</span>
      </h1>
      {description && <p className="mt-4 max-w-xl text-sm leading-relaxed text-ash">{description}</p>}
      {quickLinks && quickLinks.length > 0 && (
        <ul className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {quickLinks.map((q) => (
            <li key={q.href}>
              <Link
                href={q.href}
                aria-current={q.active ? "page" : undefined}
                className={`block whitespace-nowrap rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                  q.active ? "bg-chrome text-ink" : "text-chrome/70 ring-1 ring-inset ring-black/15 hover:text-chrome"
                }`}
              >
                {q.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Toolbar: sticky under the header */}
      <div className="sticky top-14 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 border-b border-black/5 bg-ink/85 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <button type="button" onClick={() => setSidebar((s) => !s)} className="hidden text-xs uppercase tracking-[0.16em] text-chrome/80 hover:text-chrome lg:block" aria-expanded={sidebar} aria-controls="plp-filters">
          {sidebar ? "Hide filters" : "Show filters"}
        </button>
        <button type="button" onClick={() => setDrawer(true)} className="pill pill-ghost px-4 py-2.5 lg:hidden">
          Filter &amp; Sort{chips.length > 0 && ` (${chips.length})`}
        </button>
        <label className="hidden items-center gap-3 text-xs uppercase tracking-[0.16em] text-ash lg:flex">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="rounded-full bg-transparent px-3 py-2 text-xs normal-case tracking-normal text-chrome ring-1 ring-inset ring-black/15 focus:outline-none">
            {(Object.keys(sorts) as SortKey[]).map((k) => (
              <option key={k} value={k} className="bg-ink">{sorts[k].label}</option>
            ))}
          </select>
        </label>
        <p className="text-xs text-ash lg:hidden" aria-live="polite">{list.length} results</p>
      </div>

      {chips.length > 0 && (
        <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Applied filters">
          {chips.map((c) => (
            <li key={c.k + c.v}>
              <button type="button" onClick={() => toggle(c.k, c.v)} className="flex items-center gap-1.5 rounded-full bg-black/[0.06] py-1.5 pl-3 pr-2 text-xs text-chrome hover:bg-black/10" aria-label={`Remove filter ${c.label}`}>
                {c.label} <CloseIcon width={12} height={12} />
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={clear} className="px-2 text-xs text-ash underline underline-offset-4 hover:text-chrome">Clear all</button>
          </li>
        </ul>
      )}

      <div className={`mt-6 grid gap-8 ${sidebar ? "lg:grid-cols-[230px_minmax(0,1fr)]" : ""}`}>
        {sidebar && (
          <aside id="plp-filters" aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-32 max-h-[calc(100svh-9rem)] overflow-y-auto pr-2 [scrollbar-width:thin]">
              <FacetGroups facets={facets} products={products} filters={filters} toggle={toggle} />
            </div>
          </aside>
        )}
        <div>
          <h2 className="sr-only">Products</h2>
          {list.length ? (
            <div className={`grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 ${sidebar ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {list.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 2} colorHint={filters.color} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-5 py-16">
              <p className="text-sm text-ash">No products match these filters.</p>
              <button type="button" onClick={clear} className="pill">Clear filters</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter & sort drawer */}
      <Dialog open={drawer} onClose={() => setDrawer(false)} label="Filter and sort" side="right">
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-black/10 px-5">
            <h2 className="eyebrow text-chrome">Filter &amp; Sort</h2>
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full hover:bg-black/5">
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <fieldset className="border-b border-black/10 pb-5">
              <legend className="eyebrow mb-3 text-chrome">Sort by</legend>
              <div className="space-y-1">
                {(Object.keys(sorts) as SortKey[]).map((k) => (
                  <label key={k} className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
                    <input type="radio" name="sort" checked={sort === k} onChange={() => setSort(k)} className="h-4 w-4 accent-[#eef0f3]" />
                    {sorts[k].label}
                  </label>
                ))}
              </div>
            </fieldset>
            <FacetGroups facets={facets} products={products} filters={filters} toggle={toggle} />
          </div>
          <div className="flex gap-3 border-t border-black/10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={clear} className="pill pill-ghost flex-1">Clear</button>
            <button type="button" onClick={() => setDrawer(false)} className="pill flex-[2]">Show {list.length} results</button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

function FacetGroups({ facets, products, filters, toggle }: { facets: Facet[]; products: Product[]; filters: Filters; toggle: (k: FacetKey, v: string) => void }) {
  return (
    <div className="divide-y divide-black/10">
      {facets.map((fc) => {
        // counts reflect every OTHER active filter, so shoppers see what each choice would give
        const pool = applyFilters(products, facets, filters, fc.key);
        const sizeGrid = fc.key === "size";
        return (
          <details key={fc.key} open className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm text-chrome">
              {fc.label}
              {filters[fc.key].length > 0 && <span className="ml-2 text-xs text-ash">({filters[fc.key].length})</span>}
              <span aria-hidden className="ml-auto text-ash transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className={sizeGrid ? "mt-3 grid grid-cols-3 gap-1.5" : "mt-3 space-y-1"}>
              {fc.options.map((o) => {
                const n = pool.filter((p) => fc.test(p, o.value)).length;
                const on = filters[fc.key].includes(o.value);
                if (sizeGrid)
                  return (
                    <label key={o.value} className={`cursor-pointer ${n === 0 && !on ? "opacity-35" : ""}`}>
                      <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(fc.key, o.value)} disabled={n === 0 && !on} />
                      <span className="grid h-9 place-items-center rounded-md text-xs ring-1 ring-inset ring-black/15 peer-checked:bg-chrome peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-silver">
                        {o.label}
                      </span>
                    </label>
                  );
                return (
                  <label key={o.value} className={`flex cursor-pointer items-center gap-3 py-1.5 text-sm ${n === 0 && !on ? "opacity-35" : "text-chrome/85 hover:text-chrome"}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(fc.key, o.value)} disabled={n === 0 && !on} className="h-4 w-4 shrink-0 accent-[#eef0f3]" />
                    {o.swatch && <span aria-hidden className="h-4 w-4 shrink-0 rounded-full ring-1 ring-black/25" style={{ background: o.swatch }} />}
                    <span className="flex-1">{o.label}</span>
                    <span className="text-xs text-ash">{n}</span>
                  </label>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
