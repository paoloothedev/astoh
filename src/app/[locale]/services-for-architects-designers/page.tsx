import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { EditorialSection } from "@/components/sections/editorial-section";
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
    title: t("servicesArchitects"),
    description: t("servicesArchitectsDescription"),
  };
}

export default async function ServicesArchitectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services.architects");

  return (
    <>
      <Hero
        title={t("title")}
        intro={t("intro")}
        introAlign="left"
        image="https://www.laminam.com/wp-content/uploads/2023/09/servizi-per-architetti-1-2048x1152.jpg"
        imageAlt={t("title")}
        imageAspect="16-9"
        imageFull
        imagePriority
      />
      <EditorialSection
        eyebrow={t("eyebrow")}
        title={t("title")}
        body={`${t("body1")}\n\n${t("body2")}`}
        image="https://www.laminam.com/wp-content/uploads/2023/09/servizi-per-architetti-1-2048x1152.jpg"
        alt={t("title")}
      />
      <RecallSection
        eyebrow={t("eyebrow")}
        title={t("subtitle")}
        action={<CtaButton href="/contact-us">{t("body2")}</CtaButton>}
      />
    </>
  );
}
