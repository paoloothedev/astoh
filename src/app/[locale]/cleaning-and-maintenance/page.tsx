import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { EditorialSection } from "@/components/sections/editorial-section";
import { ImageFull } from "@/components/sections/image-full";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("cleaningAndMaintenance"),
    description: t("cleaningAndMaintenanceDescription"),
  };
}

export default async function CleaningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cleaning");
  const ht = await getTranslations("home");

  return (
    <>
      <Hero
        title={t("title")}
        image="/images/home/countertop.webp"
        imageAlt={t("title")}
        imageAspect="16-9"
        imagePriority
        heading={t("heroHeading")}
      >
        <p className="l-body-2 text-muted-foreground">{t("heroBody")}</p>
      </Hero>
      <EditorialSection
        eyebrow={t("eyebrow")}
        title={t("title")}
        body={`${t("body1")}\n\n${t("body2")}`}
        image="/images/home/countertop.webp"
        alt={t("title")}
      />
      <ImageFull
        image="/images/home/vanities.webp"
        alt={t("title")}
        aspect="aspect-[21/9]"
      />
      <RecallSection
        eyebrow={t("eyebrow")}
        title={t("body3")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
