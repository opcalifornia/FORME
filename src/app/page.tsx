import { Hero } from "@/components/home/Hero";
import { getProduct } from "@/lib/products";

export default function Home() {
  const jacket = getProduct("zip-hoodie-jacket")!;
  return (
    <>
      <Hero product={jacket} />
    </>
  );
}
