import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="concrete relative aspect-[4/5] overflow-hidden rounded-xl">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
          className="object-contain p-4 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 text-sm">
        <div>
          <h3 className="text-chrome">{product.name}</h3>
          <p className="mt-0.5 text-xs text-ash">
            {product.colors.length > 1 ? `${product.colors.length} colors` : product.colors[0].name}
          </p>
        </div>
        <p className="text-silver">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
