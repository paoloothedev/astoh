import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import {
  Check,
  Flame,
  Shield,
  BadgeCheck,
  Sparkles,
  Droplets,
  Ruler,
  Factory,
  Scan,
  Paintbrush,
  CornerUpRight,
} from "lucide-react";

import { routing } from "@/i18n/routing";
import { products, getProduct, getRelatedProducts } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { RollLink } from "@/components/ui/roll-link";
import { CarouselSection } from "@/components/sections/carousel-section";
import { ProductCard } from "@/components/product-card";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/reveal";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  const t = await getTranslations({ locale, namespace: "products" });

  if (!product) return {};

  return {
    title: t(`${product.nameKey}.name`),
    description: t(`${product.descriptionKey}.description`),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations("product");
  const pt = await getTranslations("products");
  const ft = await getTranslations("product.finish");
  const bt = await getTranslations("brand");
  const related = getRelatedProducts(slug);

  const infoRows = [
    { icon: Ruler, label: t("thickness"), value: product.thickness ?? t("thicknessValue") },
    { icon: Factory, label: t("madeIn"), value: product.country ?? t("madeInValue") },
    { icon: Scan, label: t("dimensions"), value: product.dimensions ?? t("dimensionsValue") },
    { icon: Paintbrush, label: t("finished"), value: ft(product.finish) },
  ];

  if (product.mitredEdge) {
    infoRows.push({
      icon: CornerUpRight,
      label: t("mitredEdge"),
      value: t("mitredEdgeValue"),
    });
  }

  if (product.certifications) {
    infoRows.push({
      icon: BadgeCheck,
      label: t("certifications"),
      value: product.certifications,
    });
  }

  const advantages = [
    { icon: Flame, label: t("heatResistant") },
    { icon: Shield, label: t("scratchResistant") },
    { icon: Droplets, label: t("noStains") },
    { icon: Sparkles, label: t("acidResistant") },
  ];

  const productName = pt(`${product.nameKey}.name`);

  return (
    <>
      <section className="border-b border-border/50 pb-16 pt-28 sm:pb-24 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <RollLink href="/products" className="l-label text-muted-foreground hover:text-primary">
              {t("backToProducts")}
            </RollLink>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <div className="relative overflow-hidden bg-card">
                <div className="relative aspect-[1/2] max-h-[82vh]">
                  <Image
                    src={product.image}
                    alt={productName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <p className="l-label text-muted-foreground">
                  {bt("laminam")} <span className="text-border">·</span>{" "}
                  {bt("madeInItaly")} <span className="text-border">·</span>{" "}
                  {ft(product.finish)}
                </p>
                <h1 className="mt-4 font-heading text-4xl font-medium text-balance sm:text-5xl lg:text-6xl">
                  {productName}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {pt(`${product.descriptionKey}.description`)}
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-10 border-t border-border/60">
                  <h2 className="l-label mt-6 text-muted-foreground">
                    {t("info")}
                  </h2>
                  <dl className="mt-4 divide-y divide-border/50">
                    {infoRows.map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-4 py-3.5">
                        <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                        <dt className="l-label flex-1 text-muted-foreground">
                          {label}
                        </dt>
                        <dd className="text-sm font-medium text-foreground">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8">
                  <h2 className="l-label text-muted-foreground">
                    {t("advantages")}
                  </h2>
                  <ul className="mt-4 grid grid-cols-2 gap-3">
                    {advantages.map(({ icon: Icon, label }) => (
                      <li
                        key={label}
                        className="flex items-center gap-3 border border-border/50 px-4 py-3.5 text-sm text-muted-foreground"
                      >
                        <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-8 border-l-2 border-primary/50 ps-4 text-sm text-muted-foreground">
                  <span className="font-medium text-primary">{t("note")}: </span>
                  {t("noteDescription")}
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappLink(
                      `Hello ASTOH, I would like to request a quote for ${productName}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden border border-primary/40 px-7 transition-colors duration-300 hover:border-primary"
                  >
                    <span className="absolute inset-0 translate-x-[-101%] bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0" aria-hidden />
                    <Check className="relative z-10 size-4" aria-hidden />
                    <span className="l-label relative z-10 text-foreground transition-colors duration-300 group-hover:text-background">
                      {t("requestQuote")}
                    </span>
                  </a>
                  <a
                    href={whatsappLink(`Hello ASTOH, I have a question about ${productName}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 border border-[#25D366]/40 px-6 text-[#25D366] transition-colors hover:bg-[#25D366]/10"
                  >
                    <WhatsAppIcon className="size-4" aria-hidden />
                    <span className="l-label">{t("whatsapp")}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CarouselSection
        eyebrow={t("relatedTitle")}
        title={t("exploreMore")}
        headerAction={
          <RollLink href="/products" className="l-label text-muted-foreground hover:text-primary">
            {t("backToProducts")}
          </RollLink>
        }
      >
        {related.map((product) => (
          <ProductCard key={product.slug} product={product} variant="sm" />
        ))}
      </CarouselSection>
    </>
  );
}
