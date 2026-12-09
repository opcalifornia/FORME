import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about an order, sizing or returns? Get in touch with FORME.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  { q: "Shipping", a: "Free standard shipping on US orders over $100. Orders ship within 1–2 business days." },
  { q: "Returns", a: "Free returns within 30 days on unworn items with tags attached." },
  { q: "Sizing", a: "Our tops run true to size with an athletic fit. Between sizes? Size up for a relaxed feel." },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <p className="eyebrow">Contact</p>
      <h1 className="display metal mt-4 text-4xl sm:text-6xl">Get in touch</h1>
      <div className="mt-14 grid gap-16 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm to={process.env.NEXT_PUBLIC_CONTACT_EMAIL} />
        <section id="help" aria-labelledby="help-h" className="scroll-mt-24">
          <h2 id="help-h" className="eyebrow">Help</h2>
          <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="text-sm text-chrome">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ash">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
