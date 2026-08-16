import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type NewsItem = {
  title: string;
  image?: string;
  tag?: string;
  date?: string;
  href?: string;
};

export function LatestNews({
  title,
  readAllLabel,
  readAllHref,
  items,
  className,
}: {
  title: string;
  readAllLabel?: string;
  readAllHref?: string;
  items: NewsItem[];
  className?: string;
}) {
  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* border + section__title */}
        <div className="mb-12 h-px bg-border/60" data-animate-border />
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <Reveal>
            <h2 className="l-display-3 font-heading font-medium text-balance">
              {title}
            </h2>
          </Reveal>
          {readAllLabel && readAllHref ? (
            <Reveal delay={0.05}>
              <Link
                href={readAllHref}
                className="group inline-flex items-center gap-3 text-sm"
              >
                <span className="l-label border-b border-foreground/40 pb-1 text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                  {readAllLabel}
                </span>
                <ArrowUpRight
                  className="size-4 rtl:-scale-x-100 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </Reveal>
          ) : null}
        </div>

        {/* 2×2 _h-sm news cards */}
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.08}>
              <Link
                href={item.href ?? "#"}
                className="group grid gap-6 outline-none sm:grid-cols-[1fr_1fr]"
                data-cursor="discover"
              >
                <div className="relative aspect-[1/1] overflow-hidden bg-card">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col">
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary"
                    aria-hidden
                  />
                  <h5 className="mt-4 font-heading text-xl font-medium leading-snug text-balance transition-colors group-hover:text-primary sm:text-2xl">
                    {item.title}
                  </h5>
                  <div className="mt-auto flex items-center gap-3 pt-5">
                    {item.tag ? (
                      <span className="l-label inline-flex items-center bg-primary/15 px-3 py-1 text-primary">
                        {item.tag}
                      </span>
                    ) : null}
                    {item.date ? (
                      <span className="l-label text-muted-foreground">
                        {item.date}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
