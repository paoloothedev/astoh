import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MapPin, ArrowUpRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const LAMINAM_IMAGE =
  "https://www.laminam.com/wp-content/uploads/2023/09/immagini-certificazioni.jpg";

export async function BrandStrip({ className }: { className?: string }) {
  const t = await getTranslations("brand");

  const partnerCards = [
    {
      name: t("laminam"),
      tag: t("laminamTag"),
      image: LAMINAM_IMAGE,
      highlight: true,
      href: "/products",
    },
    {
      name: t("dekton"),
      tag: t("dektonTag"),
      image: "https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg",
      highlight: false,
      href: "/products",
    },
    {
      name: t("silestone"),
      tag: t("silestoneTag"),
      image: "https://www.laminam.com/wp-content/uploads/2023/09/Restaurant-ShefTerrace-Ukraine12.jpg",
      highlight: false,
      href: "/products",
    },
  ];

  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="l-label text-muted-foreground">{t("eyebrow")}</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="l-display-3 max-w-3xl font-heading font-medium text-balance lg:col-span-8">
              {t("title")}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:pb-2">
              {t("subtitle")}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {partnerCards.map((brand, i) => (
            <Reveal key={brand.name} delay={i * 0.06}>
              <Link
                href={brand.href}
                className={cn(
                  "group relative block overflow-hidden border",
                  brand.highlight
                    ? "border-primary/40"
                    : "border-border/60",
                )}
                data-cursor="discover"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-heading text-2xl font-medium text-white">
                      {brand.name}
                    </h3>
                    <p className="l-label mt-2 text-white/80">{brand.tag}</p>

                    {brand.highlight ? (
                      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-white/90">
                        <span className="l-label inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5" aria-hidden />
                          {t("madeInItaly")}
                        </span>
                        <span className="text-white/50">·</span>
                        <span className="l-label text-white/90">
                          {t("distributedBy")}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 l-label border-b border-primary/40 pb-1 text-primary transition-colors hover:border-primary"
          >
            {t("explore")}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
              aria-hidden
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}