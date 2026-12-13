import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

/** Photography is PLACEHOLDER (public/images/lifestyle/tile-*.webp). */
const tiles = [
  { label: "Women", href: "/women", image: "tile-women", alt: "Woman stretching in a cream FORME sports bra and leggings" },
  { label: "Men", href: "/men", image: "tile-men", alt: "Man in a FORME performance tee" },
  { label: "Accessories", href: "/accessories", image: "tile-accessories", alt: "FORME cap and bottle on folded tees" },
  { label: "New Arrivals", href: "/new-arrivals", image: "tile-new-arrivals", alt: "FORME hoodies in cream, black and olive on a rail" },
];

export function CategoryTiles() {
  return (
    <section aria-label="Shop by category" className="mx-auto grid max-w-[1400px] grid-cols-2 gap-2 px-2 pt-2 sm:gap-3 sm:px-4 sm:pt-3 lg:grid-cols-4">
      {tiles.map((t) => (
        <Link key={t.href} href={t.href} className="group relative block aspect-[6/5] overflow-hidden bg-coal">
          <Image src={`/images/lifestyle/${t.image}.webp`} alt={t.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
          <span className="on-photo absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
            <span className="label block text-base sm:text-xl">{t.label}</span>
            <span className="mt-1.5 inline-flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.12em] sm:text-xs">
              Shop now <ArrowIcon width={12} height={12} />
            </span>
          </span>
        </Link>
      ))}
    </section>
  );
}
