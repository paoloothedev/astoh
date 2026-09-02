import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export async function ProductCard({
  product,
  priority = false,
  className,
  variant = "hg",
}: {
  product: Product;
  priority?: boolean;
  className?: string;
  variant?: "hg" | "sm";
}) {
  const t = await getTranslations("products");
  const ft = await getTranslations("product.finish");
  const bt = await getTranslations("brand");

  const name = t(`${product.nameKey}.name`);
  const finish = ft(product.finish);

  if (variant === "sm") {
    return (
      <Link
        href={`/products/${product.slug}`}
        className={cn("group block outline-none", className)}
        data-cursor="discover"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-card">
          <Image
            src={product.image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            priority={priority}
          />
        </div>
        <div className="mt-4">
          <p className="l-label text-muted-foreground">
            {bt("laminam")} <span className="text-border">·</span> {finish}
          </p>
          <h3 className="mt-1.5 flex items-center justify-between gap-3 font-heading text-lg font-medium transition-colors group-hover:text-primary">
            {name}
            <ArrowUpRight
              className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
              aria-hidden
            />
          </h3>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn("group block outline-none", className)}
      data-cursor="discover"
    >
      <div className="relative aspect-[1/2] overflow-hidden border border-border/60 bg-card">
        <Image
          src={product.image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          priority={priority}
        />
      </div>
      <div className="mt-4">
        <h3 className="l-label-3 text-balance transition-colors group-hover:text-primary">
          {name}
        </h3>
        <p className="l-body-3 mt-1 text-muted-foreground">
          {bt("laminam")} <span className="text-border">·</span> {finish}
        </p>
      </div>
    </Link>
  );
}
