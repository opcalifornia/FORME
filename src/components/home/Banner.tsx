import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

/** "Built for more" editorial banner. Photo is PLACEHOLDER (public/images/lifestyle/banner.webp). Phone: photo, then copy. */
export function Banner() {
  return (
    <section aria-labelledby="banner-h" className="relative w-full bg-[#5e5952] md:flex md:aspect-[2048/540] md:min-h-[340px] md:items-center md:overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
        <Image src="/images/lifestyle/banner.webp" alt="Woman stretching on a mat in a FORME sports bra and leggings" fill sizes="100vw" className="object-cover object-[70%_50%] md:object-[82%_32%]" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-black/45 via-black/10 to-transparent md:block" />
      </div>
      <div className="on-photo relative mx-auto w-full max-w-[1400px] px-6 py-10 sm:px-10 md:py-0">
        <p className="eyebrow">Built for more</p>
        <h2 id="banner-h" className="display display-light mt-4 text-[clamp(1.8rem,3.4vw,3.2rem)]">
          Train. Stretch.
          <br />
          Relax.
        </h2>
        <p className="mt-4 max-w-[19rem] text-[0.95rem] leading-relaxed text-white/90 lg:text-base">Versatile pieces designed to keep up with your lifestyle.</p>
        <Link href="/collections" className="pill pill-light mt-7">
          Explore the collection <ArrowIcon width={14} height={14} />
        </Link>
      </div>
    </section>
  );
}
