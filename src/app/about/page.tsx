import type { Metadata } from "next";
import Link from "next/link";
import { FeatureStrip } from "@/components/home/FeatureStrip";

export const metadata: Metadata = {
  title: "About",
  description: "FORME makes performance training apparel in black: built to move better and live more.",
  alternates: { canonical: "/about" },
};

const values = [
  { k: "01", t: "Function first", b: "Every seam, panel and fabric earns its place. If it doesn’t help you move, it doesn’t make the cut." },
  { k: "02", t: "Quiet confidence", b: "Black, charcoal, silver. No noise. Apparel that lets the work speak." },
  { k: "03", t: "Built to last", b: "Fewer, better pieces that hold their shape and colour through hard training." },
];

export default function AboutPage() {
  return (
    <>
      <section className="concrete flex min-h-[78svh] flex-col items-center justify-center px-6 pt-14 text-center">
        <p className="eyebrow">About FORME</p>
        <h1 className="display metal mt-5 text-[clamp(2.6rem,12vw,8rem)]">Move better.<br />Live more.</h1>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-ash">
          FORME is athletic apparel for people who train with intent. We design minimal, high-performance
          essentials that move with you, from the first rep to the last mile.
        </p>
      </section>
      <FeatureStrip />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:grid-cols-3">
        {values.map((v) => (
          <div key={v.k}>
            <p className="eyebrow">{v.k}</p>
            <h2 className="display mt-4 text-xl">{v.t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ash">{v.b}</p>
          </div>
        ))}
      </section>
      <div className="flex justify-center pb-24">
        <Link href="/shop" className="pill">Shop the collection</Link>
      </div>
    </>
  );
}
