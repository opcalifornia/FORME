import { FabricDetail } from "@/components/home/FabricDetail";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { Featured } from "@/components/home/Featured";
import { Hero } from "@/components/home/Hero";
import { LifestyleSplit } from "@/components/home/LifestyleSplit";
import { ShopByActivity } from "@/components/home/ShopByActivity";
import { getProduct } from "@/lib/products";

export default function Home() {
  const jacket = getProduct("zip-hoodie-jacket")!;
  return (
    <>
      <Hero product={jacket} />
      <FeatureStrip />
      <FabricDetail />
      <Featured />
      <ShopByActivity />
      <LifestyleSplit />
    </>
  );
}
