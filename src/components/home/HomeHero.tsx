import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

/**
 * Lifestyle hero from the homepage design. Photo is a PLACEHOLDER (public/images/lifestyle/hero.webp).
 * Tablet/desktop: copy over the sky, family on the right, at the photo's own wide proportion.
 * Phone: photo first, copy below (the people would otherwise sit under the text).
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-h" className="relative w-full bg-[#ecdfd3] pt-[88px] md:flex md:pt-0 md:aspect-[2048/772] md:min-h-[440px] md:items-center md:overflow-hidden">
      <div className="relative aspect-[5/4] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
        <Image
          src="/images/lifestyle/hero.webp"
          alt="A family in FORME training wear, laughing together outdoors at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_30%] md:object-right"
        />
      </div>
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-12 pt-8 sm:px-10 md:pb-0 md:pt-[88px]">
        <p className="eyebrow text-silver">FORME</p>
        <h1 id="hero-h" className="display display-light mt-4 text-[clamp(2rem,3.7vw,3.8rem)] text-chrome">
          Move better.
          <br />
          Live more.
        </h1>
        <p className="mt-5 max-w-[20rem] text-[0.95rem] leading-relaxed text-silver lg:text-lg">Premium athletic apparel for every movement, every moment.</p>
        <Link href="/shop" className="pill pill-light mt-7 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          Shop the collection <ArrowIcon width={14} height={14} />
        </Link>
      </div>
    </section>
  );
}
