import { CollectionGrid } from "@/components/CollectionCards";
import { ProductCarousel } from "@/components/ProductCarousel";
import { FabricDetail } from "@/components/home/FabricDetail";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { Featured } from "@/components/home/Featured";
import { Hero } from "@/components/home/Hero";
import { LifestyleSplit } from "@/components/home/LifestyleSplit";
import { ShopByActivity } from "@/components/home/ShopByActivity";
import { getProduct, isNew, products, sorts } from "@/lib/products";

export default function Home() {
  const jacket = getProduct("zip-hoodie-jacket")!;
  return (
    <>
      <Hero product={jacket} />
      <FeatureStrip />
      <ProductCarousel id="home-new" eyebrow="Just in" title="New arrivals" products={products.filter(isNew).sort(sorts.newest.fn)} href="/new-arrivals" />
      <LifestyleSplit />
      <FabricDetail />
      <Featured />
      <ShopByActivity />
      <section aria-labelledby="home-col" className="mx-auto max-w-[1600px] px-4 pb-24 sm:px-6 lg:px-10">
        <p className="eyebrow">Collections</p>
        <h2 id="home-col" className="display metal mb-8 mt-3 text-3xl sm:text-5xl">Shop the collections</h2>
        <CollectionGrid />
      </section>
    </>
  );
}
