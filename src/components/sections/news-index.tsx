import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

import { news } from "@/lib/news";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export async function NewsIndex({
  className,
}: {
  className?: string;
}) {
  const t = await getTranslations("news");

  return (
    <div className={cn("grid gap-x-8 gap-y-14 md:grid-cols-3", className)}>
      {news.map((article, i) => (
        <Reveal key={article.slug} delay={(i % 3) * 0.06}>
          <Link
            href={`/news/${article.slug}`}
            className="group block outline-none"
            data-cursor="discover"
          >
            <div className="relative aspect-[1/1] overflow-hidden bg-card">
              <Image
                src={article.image}
                alt={t(`${article.titleKey}`)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
            <div className="mt-5">
              <ArrowUpRight
                className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary rtl:-scale-x-100"
                aria-hidden
              />
              <h3 className="mt-3 l-display-8 font-heading font-medium leading-snug text-balance transition-colors group-hover:text-primary">
                {t(`${article.titleKey}`)}
              </h3>
              <div className="mt-4 flex items-center gap-3">
                <span className="l-label-6 inline-flex items-center bg-primary/15 px-2.5 py-1 text-primary">
                  {t(`${article.categoryKey}`)}
                </span>
                <span className="l-label-6 text-muted-foreground">
                  {t(`${article.dateKey}`)}
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
