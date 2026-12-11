import Image from "next/image";
import Link from "next/link";
import { getProduct, productImage } from "@/lib/products";

/**
 * Men's / women's split. Imagery is PLACEHOLDER (product shots on concrete):
 * swap `image` for real monochrome lifestyle photos when available.
 */
const panels = [
  { label: "Men", href: "/men", product: "heavyweight-hoodie" },
  { label: "Women", href: "/women", product: "sculpt-flare-leggings" },
];

export function LifestyleSplit() {
  return (
    <section aria-label="Shop men and women" className="grid gap-2 px-2 pb-2 sm:grid-cols-2">
      {panels.map((p) => {
        const prod = getProduct(p.product)!;
        return (
          <Link key={p.label} href={p.href} className="concrete group relative block aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[3/4]">
            <Image src={productImage(prod)} alt="" fill sizes="(min-width:640px) 50vw, 100vw" className="object-contain p-[12%] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
              <h2 className="display metal text-[clamp(2.2rem,10vw,4.5rem)]">{p.label}</h2>
              <span className="pill mb-1 px-4 py-2.5 text-[0.65rem]">Shop</span>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
