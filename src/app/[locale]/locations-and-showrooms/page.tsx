import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { PlaceIndex } from "@/components/sections/place-index";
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
    title: t("locations"),
    description: t("locationsDescription"),
  };
}

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("locations");
  const ht = await getTranslations("home");

  return (
    <>
      <Hero
        title={t("title")}
        image="https://www.laminam.com/wp-content/uploads/2023/09/pagina-sedi-showroom-1024x576.jpg"
        imageAlt={t("title")}
        imageAspect="16-9"
        imagePriority
        heading={t("heroHeading")}
      />
      <div
        className="l-section"
        style={{ paddingTop: "max(156px,min(192px,10vw))" }}
      >
        <div className="l-container">
          <PlaceIndex />
        </div>
      </div>
      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
