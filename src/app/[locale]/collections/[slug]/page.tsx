import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import {
  collections,
  getCollection,
  getCollectionProducts,
  getNextCollection,
} from "@/lib/collections";
import { Hero } from "@/components/hero";
import { SurfaceIndex } from "@/components/sections/surface-index";
import { ImageFull } from "@/components/sections/image-full";
import { NextSection } from "@/components/sections/next-section";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    collections.map((c) => ({ locale, slug: c.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const collection = getCollection(slug);
  const t = await getTranslations({ locale, namespace: "collections" });
  if (!collection) return {};

  return {
    title: t(`${collection.nameKey}.name`),
    description: t(`${collection.descriptionKey}.description`),
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const collection = getCollection(slug);
  if (!collection) notFound();

  const t = await getTranslations("collections");
  const ht = await getTranslations("home");
  const name = t(`${collection.nameKey}.name`);
  const desc = t(`${collection.descriptionKey}.description`);
  const next = getNextCollection(collection.slug);
  const nextName = t(`${next.nameKey}.name`);
  const products = getCollectionProducts(collection);

  return (
    <>
      <Hero
        title={name}
        titleSize="l-display-1"
        upper
        centered
        image={collection.image}
        imageAlt={name}
        imageAspect="3-4"
        imageFull
        imagePriority
      />

      {desc ? (
        <section className="l-section-hero" style={{ paddingTop: "max(16px,min(32px,1.6666666667vw))" }}>
          <div className="l-container">
            <div className="l-row">
              <div className="l-col l-col-sm-8 l-offset-sm-2">
                <div className="text-center">
                  <p className="l-body-2 text-muted-foreground">{desc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {products.length > 0 ? (
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SurfaceIndex slugs={collection.productSlugs} />
          </div>
        </section>
      ) : null}

      <ImageFull
        image={collection.image}
        alt={name}
        aspect="aspect-[21/9]"
      />

      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />

      <NextSection
        eyebrow={t("nextEyebrow")}
        label={`${next.productSlugs.length} · ${t("count")}`}
        title={nextName}
        image={next.image}
        alt={nextName}
        href={`/collections/${next.slug}`}
      />
    </>
  );
}
