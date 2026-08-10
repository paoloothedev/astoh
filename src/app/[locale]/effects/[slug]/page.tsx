import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { effects, getEffect } from "@/lib/effects";
import { IndexHero } from "@/components/index-hero";
import { SurfaceIndex } from "@/components/sections/surface-index";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    effects.map((e) => ({ locale, slug: e.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const effect = getEffect(slug);
  const t = await getTranslations({ locale, namespace: "effects" });
  if (!effect) return {};

  return {
    title: t(`${effect.nameKey}.name`),
    description: t(`${effect.descriptionKey}.description`),
  };
}

export default async function EffectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const effect = getEffect(slug);
  if (!effect) notFound();

  const t = await getTranslations("effects");
  const ht = await getTranslations("home");
  const name = t(`${effect.nameKey}.name`);
  const desc = t(`${effect.descriptionKey}.description`);

  return (
    <>
      <IndexHero
        title={name}
        count={effect.productSlugs.length}
        countLabel={t("surfaces")}
        description={`<strong>${name}: ${desc}</strong>`}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {effect.productSlugs.length > 0 ? (
            <SurfaceIndex slugs={effect.productSlugs} />
          ) : (
            <div className="flex min-h-[24rem] flex-col items-center justify-center border border-dashed border-border/60 px-6 text-center">
              <p className="l-display-4 font-heading font-medium">{t("empty")}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                {t("emptyDescription")}
              </p>
            </div>
          )}
        </div>
      </section>

      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
