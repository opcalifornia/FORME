import type { Metadata } from "next";
import Link from "next/link";
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS, formatPrice } from "@/lib/products";

export const metadata: Metadata = { title: "FAQ", alternates: { canonical: "/help/faq" } };

const faqs: { q: string; a: React.ReactNode }[] = [
  { q: "How do FORME pieces fit?", a: <>Each product lists its fit (Tight, Athletic, Regular, Relaxed or Oversized) and a fit note. Use <strong>Find My Size</strong> on any product page, or see the <Link href="/help/size-guide">size guide</Link>.</> },
  { q: "Are the leggings squat-proof?", a: "Yes. Pieces made in our Sculpt Knit are tested to be non-sheer and are marked squat-proof on the product page." },
  { q: "How should I wash my FORME gear?", a: "Cold wash, no fabric softener, and hang dry where possible. Every product page has its own care instructions." },
  { q: "Which payment methods do you accept?", a: "Checkout is handled securely by Stripe. Major cards are accepted; wallets like Apple Pay and Google Pay appear when available on your device." },
  { q: "Do you offer free shipping?", a: `Yes, standard shipping is free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.` },
  { q: "What is your return policy?", a: `Free returns within ${RETURN_DAYS} days on unworn items with tags attached.` },
  { q: "Do you ship internationally?", a: "We currently ship to the United States and Canada." },
];

export default function FAQ() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.filter((f) => typeof f.a === "string").map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 className="display metal text-3xl sm:text-5xl">FAQ</h1>
      <div className="mt-8 max-w-2xl divide-y divide-white/10 border-y border-white/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm text-chrome">
              {f.q}
              <span aria-hidden className="text-ash transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-3 text-sm leading-relaxed text-ash [&_a]:text-chrome [&_a]:underline [&_strong]:text-chrome">{f.a}</div>
          </details>
        ))}
      </div>
    </>
  );
}
