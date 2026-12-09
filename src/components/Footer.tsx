import Link from "next/link";
import { LogoFull } from "./Logo";

const cols = [
  { title: "Shop", links: [["All products", "/shop"], ["Men", "/shop?gender=men"], ["Women", "/shop?gender=women"], ["Accessories", "/shop?category=accessories"]] },
  { title: "FORME", links: [["About", "/about"], ["Contact", "/contact"]] },
  { title: "Help", links: [["Shipping & returns", "/contact#help"], ["Size guide", "/contact#help"]] },
] as const;

export function Footer() {
  return (
    <footer className="concrete relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <p className="display metal text-center text-[clamp(2.4rem,11vw,9rem)] leading-[0.95]">
          Move better.
          <br />
          Live more.
        </p>
        <div className="mt-16 flex justify-center">
          <LogoFull className="w-44" />
        </div>
        <div className="mt-16 grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="eyebrow">{c.title}</h3>
              <ul className="mt-4 space-y-3 text-chrome/80">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-white">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-16 text-xs text-ash">© {new Date().getFullYear()} FORME Athletic Apparel. All rights reserved.</p>
      </div>
    </footer>
  );
}
