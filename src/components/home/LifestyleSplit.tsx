import Image from "next/image";
import Link from "next/link";

/**
 * Men's / women's split. Imagery is PLACEHOLDER (product frames on concrete):
 * drop real monochrome lifestyle photos at /public/images/lifestyle-men.webp and
 * /public/images/lifestyle-women.webp and switch `image` below.
 */
const panels = [
  { label: "Men", href: "/shop?gender=men", image: "/spins/performance-tee/001.webp", photo: false },
  { label: "Women", href: "/shop?gender=women", image: "/spins/high-rise-leggings/001.webp", photo: false },
];

export function LifestyleSplit() {
  return (
    <section aria-label="Shop by collection" className="grid gap-2 px-2 pb-2 sm:grid-cols-2">
      {panels.map((p) => (
        <Link key={p.label} href={p.href} className="concrete group relative block aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[3/4]">
          <Image
            src={p.image}
            alt=""
            fill
            sizes="(min-width:640px) 50vw, 100vw"
            className={`${p.photo ? "object-cover grayscale" : "object-contain p-[12%]"} transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]`}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
            <h2 className="display metal text-[clamp(2.2rem,10vw,4.5rem)]">{p.label}</h2>
            <span className="pill mb-1 px-4 py-2.5 text-[0.65rem]">Shop</span>
          </div>
        </Link>
      ))}
    </section>
  );
}
