import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/products";

/** Slim black policy bar, as in the homepage design. */
export function AnnouncementBar() {
  return (
    <div className="flex h-8 items-center justify-center bg-night px-4 text-center" role="region" aria-label="Store benefits">
      <p className="text-[0.68rem] font-semibold text-white">
        Free Shipping on Orders {formatPrice(FREE_SHIPPING_THRESHOLD)}+ <span aria-hidden className="mx-2 text-white/50">|</span> Easy Returns
      </p>
    </div>
  );
}
