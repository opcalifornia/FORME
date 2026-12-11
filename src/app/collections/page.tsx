import type { Metadata } from "next";
import { CollectionCard } from "@/components/CollectionCards";
import { collections } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Core Training, Aero Run, Sculpt and Off-Duty: FORME collections built for how you move.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 sm:px-6 lg:px-10">
      <p className="eyebrow">Collections</p>
      <h1 className="display metal mt-3 text-4xl sm:text-6xl">Built for how you move</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-ash">Four families, one standard. Each collection is engineered around a way of training, from fast miles to slow Sundays.</p>
      <div className="mt-10 grid gap-2 sm:gap-3">
        {collections.map((c) => (
          <CollectionCard key={c.slug} c={c} size="lg" />
        ))}
      </div>
    </div>
  );
}
