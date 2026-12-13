"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HELP_TOPICS } from "./topics";


export function HelpNav() {
  const path = usePathname();
  return (
    <nav aria-label="Help topics" className="lg:sticky lg:top-28 lg:self-start">
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-1 lg:px-0">
        {HELP_TOPICS.map((t) => (
          <li key={t.href}>
            <Link
              href={t.href}
              aria-current={path === t.href ? "page" : undefined}
              className={`block whitespace-nowrap rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] lg:rounded-lg lg:px-3 lg:normal-case lg:tracking-normal lg:text-sm ${
                path === t.href ? "bg-chrome text-ink" : "text-chrome/75 ring-1 ring-inset ring-black/15 hover:text-chrome lg:ring-0"
              }`}
            >
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
