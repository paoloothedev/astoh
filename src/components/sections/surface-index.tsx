import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";

export function SurfaceIndex({
  slugs,
  className,
}: {
  slugs?: string[];
  className?: string;
}) {
  const list = slugs
    ? slugs
        .map((slug) => products.find((p) => p.slug === slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : products;

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-6",
        className,
      )}
    >
      {list.map((product, i) => (
        <ProductCard key={product.slug} product={product} priority={i < 4} />
      ))}
    </div>
  );
}
