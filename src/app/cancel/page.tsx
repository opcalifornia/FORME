import type { Metadata } from "next";
import Link from "next/link";
import { OpenBag } from "./OpenBag";

export const metadata: Metadata = { title: "Checkout cancelled", robots: { index: false } };

export default function CancelPage() {
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 pt-14 text-center">
      <p className="eyebrow">Checkout cancelled</p>
      <h1 className="display metal mt-4 text-4xl sm:text-6xl">No rush.</h1>
      <p className="mt-6 max-w-sm text-sm text-ash">Nothing was charged. Your bag is saved for when you&rsquo;re ready.</p>
      <div className="mt-10 flex gap-3">
        <OpenBag />
        <Link href="/shop" className="pill pill-ghost">Shop</Link>
      </div>
    </div>
  );
}
