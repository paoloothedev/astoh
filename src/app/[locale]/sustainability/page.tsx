import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { EditorialSection } from "@/components/sections/editorial-section";
import { ImageFull } from "@/components/sections/image-full";
import { QuoteSection } from "@/components/sections/quote-section";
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
    title: t("sustainability"),
    description: t("sustainabilityDescription"),
  };
}

export default async function SustainabilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sustainability");
  const ht = await getTranslations("home");

  return (
    <>
      <Hero
        title={t("title")}
        upper
        image="https://www.laminam.com/wp-content/uploads/2023/09/Sustainability.jpg"
        imageAlt={t("title")}
        imagePriority
        heading={t("heroHeading")}
      >
        <p className="l-body-2 text-muted-foreground">{t("heroBody")}</p>
      </Hero>

      <EditorialSection
        eyebrow={t("eyebrow")}
        title={t("title")}
        body={`${t("body1")}\n\n${t("body2")}`}
        image="https://www.laminam.com/wp-content/uploads/2023/09/Sustainability2-768x1024.jpg"
        alt={t("title")}
      />

      <ImageFull
        image="https://www.laminam.com/wp-content/uploads/2023/09/Sustainability3-768x1024.jpg"
        alt={t("title")}
        aspect="aspect-[21/9]"
      />

      <QuoteSection quote={t("body3")} />

      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
