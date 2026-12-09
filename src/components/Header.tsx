"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, products } from "@/lib/products";
import { AnnouncementBar } from "./AnnouncementBar";
import { Dialog } from "./Dialog";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const NAV = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?gender=men", label: "Men" },
  { href: "/shop?gender=women", label: "Women" },
  { href: "/about", label: "About" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/contact", label: "Contact" },
];

const iconBtn =
  "grid h-10 w-10 place-items-center rounded-full text-chrome/80 transition-colors hover:bg-white/5 hover:text-white";

export function Header({ mark }: { mark: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const cart = useCart();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return products;
    return products.filter((p) => `${p.name} ${p.category} ${p.gender}`.toLowerCase().includes(t));
  }, [q]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-chrome focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      {/* Bar slides away once you scroll; nav stays. transform only, no layout shift. */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color] duration-300 ${
          scrolled ? "-translate-y-8 bg-ink/70 backdrop-blur-md" : "translate-y-0 bg-transparent"
        }`}
      >
        <AnnouncementBar />
        <nav aria-label="Primary" className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-6">
          <Link href="/" className="flex h-10 items-center px-2" aria-label="FORME home">
            {mark}
          </Link>
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
            {NAV.slice(0, 4).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[0.7rem] uppercase tracking-[0.2em] text-chrome/70 transition-colors hover:text-white">
                  {n.label === "Shop all" ? "Shop" : n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center">
            <button type="button" className={iconBtn} aria-label="Search" onClick={() => setSearch(true)}>
              <SearchIcon />
            </button>
            <Link href="/wishlist" className={`${iconBtn} hidden sm:grid`} aria-label="Wishlist">
              <HeartIcon />
            </Link>
            <button
              type="button"
              className={`${iconBtn} relative`}
              aria-label={`Bag, ${cart.count} ${cart.count === 1 ? "item" : "items"}`}
              onClick={() => cart.setOpen(true)}
            >
              <BagIcon />
              {cart.count > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-chrome px-1 text-[0.6rem] font-semibold text-ink">
                  {cart.count}
                </span>
              )}
            </button>
            <button
              type="button"
              className={iconBtn}
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="site-menu"
              onClick={() => setMenu(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      <Dialog open={menu} onClose={() => setMenu(false)} label="Menu" className="concrete">
        <div id="site-menu" className="flex h-full flex-col px-6 pb-10 pt-3">
          <div className="flex h-11 items-center justify-end">
            <button type="button" className={iconBtn} aria-label="Close menu" onClick={() => setMenu(false)}>
              <CloseIcon />
            </button>
          </div>
          <ul className="mt-10 space-y-3">
            {NAV.map((n, i) => (
              <li key={n.href} style={{ transitionDelay: menu ? `${80 + i * 50}ms` : "0ms" }}
                className={`transition-all duration-700 ease-out-expo ${menu ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                <Link href={n.href} onClick={() => setMenu(false)} className="display metal block text-4xl sm:text-6xl">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-auto">Move better. Live more.</p>
        </div>
      </Dialog>

      <Dialog open={search} onClose={() => setSearch(false)} label="Search products">
        <div className="mx-auto flex h-full max-w-3xl flex-col px-6 pt-3">
          <div className="flex h-11 items-center justify-end">
            <button type="button" className={iconBtn} aria-label="Close search" onClick={() => setSearch(false)}>
              <CloseIcon />
            </button>
          </div>
          <label htmlFor="site-search" className="eyebrow mt-6">Search</label>
          <input
            id="site-search"
            data-autofocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Hoodie, tee, leggings…"
            className="display mt-3 w-full border-b border-white/15 bg-transparent pb-3 text-2xl text-chrome placeholder:text-white/20 focus:border-white/50 focus:outline-none"
          />
          <ul className="mt-6 divide-y divide-white/5 overflow-y-auto" aria-live="polite">
            {results.map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`} onClick={() => setSearch(false)} className="flex items-center justify-between py-4 text-sm hover:text-white">
                  <span>{p.name}</span>
                  <span className="text-ash">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
            {!results.length && <li className="py-4 text-sm text-ash">No matches.</li>}
          </ul>
        </div>
      </Dialog>
    </>
  );
}
