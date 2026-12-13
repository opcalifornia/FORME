import { Banner } from "@/components/home/Banner";
import { BestSellers } from "@/components/home/BestSellers";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { Community } from "@/components/home/Community";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { HomeHero } from "@/components/home/HomeHero";

/** Homepage, following the FORME homepage design. */
export default function Home() {
  return (
    <>
      <HomeHero />
      <CategoryTiles />
      <FeatureStrip />
      <Banner />
      <BestSellers />
      <Community />
    </>
  );
}
