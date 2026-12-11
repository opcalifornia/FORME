import Link from "next/link";
import { FOOTER } from "@/lib/nav";
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, formatPrice } from "@/lib/products";
import { LogoFull } from "./Logo";

const promises = [
  { t: "Free shipping", b: `On orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}` },
  { t: "Free returns", b: `Within ${RETURN_DAYS} days, unworn with tags` },
  { t: "Secure checkout", b: "Payments processed by Stripe" },
  { t: "Size help", b: "Find My Size on every product" },
];

export function Footer() {
  return (
    <footer className="concrete relative overflow-hidden border-t border-white/5">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-b border-white/5 lg:grid-cols-4">
        {promises.map((p) => (
          <li key={p.t} className="px-6 py-7">
            <p className="text-sm text-chrome">{p.t}</p>
            <p className="mt-1 text-xs text-ash">{p.b}</p>
          </li>
        ))}
      </ul>
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <p className="display metal text-center text-[clamp(2.4rem,11vw,9rem)] leading-[0.95]">
          Move better.
          <br />
          Live more.
        </p>
        <div className="mt-16 flex justify-center">
          <LogoFull className="w-44" />
        </div>
        <div className="mt-16 grid grid-cols-2 gap-10 text-sm sm:grid-cols-4">
          {FOOTER.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="eyebrow">{c.title}</h2>
              <ul className="mt-4 space-y-3 text-chrome/80">
                {c.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-ash sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} FORME Athletic Apparel. All rights reserved.</p>
          <p>United States · USD</p>
        </div>
      </div>
    </footer>
  );
}
