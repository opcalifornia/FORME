import type { Metadata } from "next";
import Link from "next/link";
import { HELP_TOPICS } from "./topics";

export const metadata: Metadata = { title: "Help", description: "Orders, shipping, returns, sizing and FAQs.", alternates: { canonical: "/help" } };

export default function HelpHome() {
  return (
    <>
      <h1 className="display metal text-4xl sm:text-5xl">How can we help?</h1>
      <ul className="mt-10 grid gap-2 sm:grid-cols-2 sm:gap-3">
        {HELP_TOPICS.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="concrete block rounded-xl p-6 ring-1 ring-inset ring-white/5 transition hover:ring-white/20">
              <span className="block text-base text-chrome">{t.label}</span>
              <span className="mt-1 block text-sm text-ash">{t.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
