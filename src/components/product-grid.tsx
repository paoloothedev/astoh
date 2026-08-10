import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion/reveal";

export function ProductGrid({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-6",
        className,
      )}
    >
      {products.map((product, i) => (
        <Reveal key={product.slug} delay={(i % 4) * 0.06}>
          <ProductCard product={product} priority={i < 8} />
        </Reveal>
      ))}
    </div>
  );
}
