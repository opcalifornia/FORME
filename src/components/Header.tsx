"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { NAV, SECONDARY, type NavSection } from "@/lib/nav";
import { formatPrice, getProduct, productImage } from "@/lib/products";
import { popularSearches, searchProducts } from "@/lib/search";
import { AnnouncementBar } from "./AnnouncementBar";
import { Dialog } from "./Dialog";
import { ArrowIcon, BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const iconBtn = "grid h-10 w-10 place-items-center rounded-full text-chrome/80 transition-colors hover:bg-black/5 hover:text-chrome";

export function Header({ mark }: { mark: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [level, setLevel] = useState<string | null>(null); // mobile drill-down
  const [mega, setMega] = useState<string | null>(null); // desktop mega menu
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const cart = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Any navigation closes every menu.
  useEffect(() => {
    setMega(null);
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mega]);

  const openMega = (key: string | null, delay = 120) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMega(key), delay);
  };

  const results = useMemo(() => searchProducts(q).slice(0, 6), [q]);
  const submitSearch = (term: string) => {
    if (!term.trim()) return;
    setSearch(false);
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  };

  const solid = scrolled || mega !== null;
  const current = NAV.find((n) => n.key === level);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-chrome focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      {/* Bar slides away once you scroll; nav stays. transform only, no layout shift. */}
      <header
        onMouseLeave={() => openMega(null, 160)}
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color] duration-300 ${
          scrolled ? "-translate-y-8" : "translate-y-0"
        } ${solid ? "bg-ink/95 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md" : "bg-gradient-to-b from-ink/95 via-ink/75 to-ink/0 max-md:bg-ink/95"}`}
      >
        <AnnouncementBar />
        <nav aria-label="Primary" className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6">
          <Link href="/" className="flex h-10 items-center justify-self-start px-2" aria-label="FORME home">
            {mark}
          </Link>

          {/* Desktop mega menu: each panel sits right after its link, so Tab walks into it. */}
          <ul className="hidden h-full items-stretch lg:flex">
            {NAV.map((n) => (
              <li
                key={n.key}
                className="static flex"
                onMouseEnter={() => openMega(n.columns.length ? n.key : null)}
                onFocus={() => openMega(n.columns.length ? n.key : null, 0)}
              >
                <Link
                  href={n.href}
                  className={`flex items-center gap-1 px-3.5 font-[family-name:var(--font-display)] text-[0.8rem] font-medium transition-colors ${
                    mega === n.key || pathname.startsWith(n.href) ? "text-chrome" : "text-chrome/80 hover:text-chrome"
                  }`}
                >
                  <span className={`border-b py-1 ${mega === n.key ? "border-black/60" : "border-transparent"}`}>{n.label}</span>
                  {n.columns.length > 0 && (
                    <svg aria-hidden width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={`transition-transform ${mega === n.key ? "rotate-180" : ""}`}>
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                </Link>
                {n.columns.length > 0 && <MegaPanel section={n} open={mega === n.key} />}
              </li>
            ))}
          </ul>

          <div className="col-start-3 flex items-center justify-self-end">
            <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearch(true)}>
              <SearchIcon />
            </button>
            <Link href="/wishlist" className={`${iconBtn} hidden sm:grid`} aria-label="Wishlist">
              <HeartIcon />
            </Link>
            <button type="button" className={`${iconBtn} relative`} aria-label={`Bag, ${cart.count} ${cart.count === 1 ? "item" : "items"}`} onClick={() => cart.setOpen(true)}>
              <BagIcon />
              {cart.count > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-chrome px-1 text-[0.6rem] font-semibold text-ink">{cart.count}</span>
              )}
            </button>
            <button type="button" className={`${iconBtn} lg:hidden`} aria-label="Menu" aria-expanded={menu} aria-controls="site-menu" onClick={() => setMenu(true)}>
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>
      {/* dim the page under an open mega menu */}
      <div aria-hidden className={`pointer-events-none fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 ${mega ? "opacity-100" : "opacity-0"}`} />

      {/* Mobile: two-level drill-down */}
      <Dialog
        open={menu}
        onClose={() => {
          setMenu(false);
          setLevel(null);
        }}
        label="Menu"
        side="right"
        className="concrete"
      >
        <div id="site-menu" className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between px-3">
            {current ? (
              <button type="button" onClick={() => setLevel(null)} className="flex h-10 items-center gap-2 px-2 text-xs uppercase tracking-[0.18em] text-chrome/80">
                <ArrowIcon className="rotate-180" width={16} height={16} /> All
              </button>
            ) : (
              <span />
            )}
            <button type="button" className={iconBtn} aria-label="Close menu" onClick={() => { setMenu(false); setLevel(null); }}>
              <CloseIcon />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            {/* level 1 */}
            <div className={`absolute inset-0 overflow-y-auto px-6 pb-10 transition-transform duration-500 ease-out-expo ${current ? "-translate-x-full" : "translate-x-0"}`} aria-hidden={!!current} inert={!!current}>
              <ul className="mt-4 space-y-1">
                {NAV.map((n) => (
                  <li key={n.key}>
                    {n.columns.length ? (
                      <button type="button" onClick={() => setLevel(n.key)} className="flex w-full items-center justify-between py-3 text-left">
                        <span className="display text-[clamp(1.3rem,6.5vw,1.9rem)]">{n.label}</span>
                        <ArrowIcon className="shrink-0 text-ash" />
                      </button>
                    ) : (
                      <Link href={n.href} className="flex w-full items-center justify-between py-3">
                        <span className="display text-[clamp(1.3rem,6.5vw,1.9rem)]">{n.label}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <ul className="mt-10 space-y-3 border-t border-black/10 pt-6 text-sm text-chrome/80">
                <li><Link href="/wishlist" className="hover:text-chrome">Wishlist</Link></li>
                <li><Link href="/bag" className="hover:text-chrome">Bag</Link></li>
                {SECONDARY.map((l) => (
                  <li key={l.href}><Link href={l.href} className="hover:text-chrome">{l.label}</Link></li>
                ))}
                <li><Link href="/about" className="hover:text-chrome">About FORME</Link></li>
              </ul>
            </div>
            {/* level 2 */}
            <div className={`absolute inset-0 overflow-y-auto px-6 pb-10 transition-transform duration-500 ease-out-expo ${current ? "translate-x-0" : "translate-x-full"}`} aria-hidden={!current} inert={!current}>
              {current && (
                <>
                  <h2 className="display metal mt-2 text-3xl">{current.label}</h2>
                  <Link href={current.href} className="mt-4 inline-flex items-center gap-2 text-sm text-chrome underline-offset-4 hover:underline">
                    Shop {current.label} <ArrowIcon width={14} height={14} />
                  </Link>
                  {current.columns.map((c) => (
                    <section key={c.title} className="mt-8">
                      <h3 className="eyebrow">{c.title}</h3>
                      <ul className="mt-3 space-y-1">
                        {c.links.map((l) => (
                          <li key={l.href + l.label}>
                            <Link href={l.href} className="block py-2 text-lg text-chrome hover:text-chrome">{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </Dialog>

      <Dialog open={search} onClose={() => setSearch(false)} label="Search products">
        <div className="mx-auto flex h-full max-w-3xl flex-col px-6 pt-3">
          <div className="flex h-11 items-center justify-end">
            <button type="button" className={iconBtn} aria-label="Close search" onClick={() => setSearch(false)}>
              <CloseIcon />
            </button>
          </div>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch(q);
            }}
          >
            <label htmlFor="site-search" className="eyebrow mt-6 block">Search</label>
            <input
              id="site-search"
              data-autofocus
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Hoodie, leggings, run…"
              enterKeyHint="search"
              className="display mt-3 w-full border-b border-black/15 bg-transparent pb-3 text-2xl text-chrome placeholder:text-black/20 focus:border-black/50 focus:outline-none"
            />
          </form>
          {!q.trim() ? (
            <div className="mt-8">
              <h2 className="eyebrow">Popular searches</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {popularSearches.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => submitSearch(s)} className="rounded-full px-4 py-2 text-sm ring-1 ring-inset ring-black/15 hover:ring-black/40">{s}</button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-6 overflow-y-auto pb-10" aria-live="polite">
              <ul className="divide-y divide-black/5">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} className="flex items-center gap-4 py-3 text-sm hover:text-chrome">
                      <span className="concrete relative h-16 w-14 shrink-0 overflow-hidden rounded-md">
                        <Image src={productImage(p)} alt="" fill sizes="56px" className="object-contain p-1" />
                      </span>
                      <span className="flex-1">{p.name}</span>
                      <span className="text-ash">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {results.length ? (
                <button type="button" onClick={() => submitSearch(q)} className="pill mt-6">See all results</button>
              ) : (
                <p className="py-4 text-sm text-ash">No matches for &ldquo;{q}&rdquo;. Try &ldquo;leggings&rdquo; or &ldquo;run&rdquo;.</p>
              )}
            </div>
          )}
        </div>
      </Dialog>
    </>
  );
}

function MegaPanel({ section, open }: { section: NavSection; open: boolean }) {
  const promo = section.promo;
  const promoProduct = promo ? getProduct(promo.image) : undefined;
  return (
    <div
      className={`absolute inset-x-0 top-full border-b border-black/10 bg-ink transition-[opacity,visibility,transform] duration-300 ease-out-expo ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.3fr)] gap-10 px-10 pb-12 pt-8">
        {section.columns.map((c) => (
          <div key={c.title}>
            <p className="eyebrow">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-chrome/80 transition-colors hover:text-chrome">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {promo && promoProduct && (
          <Link href={promo.href} className="concrete group relative col-start-5 row-start-1 block aspect-[4/3] overflow-hidden rounded-sm">
            <Image src={productImage(promoProduct)} alt="" fill sizes="320px" className="object-contain p-6 transition-transform duration-700 ease-out-expo group-hover:scale-105" />
            <span className="absolute bottom-4 left-5">
              <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-ash">{promo.label}</span>
              <span className="display mt-1 block text-lg">{promo.title}</span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
