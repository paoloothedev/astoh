import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

import { collections, getCollectionProducts } from "@/lib/collections";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function CollectionIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("collections");

  return (
    <div className={cn("grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3", className)}>
      {collections.map((collection, i) => {
        const count = getCollectionProducts(collection).length;
        const name = t(`${collection.nameKey}.name`);
        return (
          <Reveal key={collection.slug} delay={(i % 3) * 0.06}>
            <Link
              href={`/collections/${collection.slug}`}
              className="group block outline-none"
              data-cursor="discover"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-border/60 bg-card">
                <Image
                  src={collection.image}
                  alt={name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <ArrowUpRight
                  className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary rtl:-scale-x-100"
                  aria-hidden
                />
                <h3 className="mt-3 l-display-7 font-heading font-medium text-balance transition-colors group-hover:text-primary">
                  {name}
                </h3>
                <p className="l-label-4 mt-1 text-muted-foreground">
                  {count} {t("count")}
                </p>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
