import type { Metadata } from "next";
import { WishlistGrid } from "./WishlistGrid";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6">
      <p className="eyebrow px-1">Saved</p>
      <h1 className="display metal mt-3 px-1 text-4xl sm:text-6xl">Wishlist</h1>
      <WishlistGrid />
    </div>
  );
}
