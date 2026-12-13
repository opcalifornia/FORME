import Link from "next/link";
import { FOOTER } from "@/lib/nav";
import { site } from "@/lib/site";
import { LogoFull } from "./Logo";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" /></>,
  tiktok: <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.6 2.3 4.2 5 4.3" />,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" /></>,
  pinterest: <><circle cx="12" cy="12" r="8.5" /><path d="M11.4 8.6c2.6-.5 4.3 1 4 3.2-.3 2-1.8 3-3.2 2.6-.9-.3-1.2-1.1-1-2M12 11l-2 8" /></>,
};

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="border-t border-black/5 bg-ink">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[auto_1px_minmax(0,1fr)_1px_auto] lg:items-start lg:gap-12">
        <div className="flex flex-col items-center lg:items-start">
          <LogoFull className="w-44" />
        </div>
        <span aria-hidden className="hidden h-full bg-black/15 lg:block" />
        <div className="grid grid-cols-3 gap-6 text-sm">
          {FOOTER.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold text-chrome">{c.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[0.82rem] text-silver">
                {c.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="hover:text-black hover:underline underline-offset-4">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <span aria-hidden className="hidden h-full bg-black/15 lg:block" />
        {socials.length > 0 ? (
          <ul className="flex justify-center gap-5 lg:justify-start" aria-label="FORME on social media">
            {socials.map(([k, url]) => (
              <li key={k}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`FORME on ${k[0].toUpperCase() + k.slice(1)}`} className="grid h-10 w-10 place-items-center text-chrome hover:text-black">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{SOCIAL_ICONS[k]}</svg>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}
      </div>
      <div className="border-t border-black/5">
        <p className="mx-auto max-w-[1400px] px-6 py-5 text-center text-xs text-ash sm:px-10 lg:text-left">© {new Date().getFullYear()} FORME Athletic Apparel. All rights reserved.</p>
      </div>
    </footer>
  );
}
