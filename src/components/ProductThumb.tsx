import { useState } from "react";
import { getFallbackImage, type Product } from "@/data/products";
import { ProductImageFallback } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

type ProductThumbProps = {
  product: Product;
  className?: string;
  imageClassName?: string;
};

export function ProductThumb({ product, className, imageClassName }: ProductThumbProps) {
  const [src, setSrc] = useState<string | undefined>(product.image || getFallbackImage(product));
  const [errored, setErrored] = useState(false);

  return (
    <div className={cn("overflow-hidden bg-surface", className)}>
      {!errored && src ? (
        <img
          src={src}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            const next = getFallbackImage(product, src);
            if (next && next !== src) setSrc(next);
            else setErrored(true);
          }}
          className={cn("h-full w-full object-contain", imageClassName)}
        />
      ) : (
        <ProductImageFallback categorySlug={product.categorySlug} compact productName={product.name} />
      )}
    </div>
  );
}
