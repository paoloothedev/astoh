import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { EditorialSection } from "@/components/sections/editorial-section";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("workWithUs"),
    description: t("workWithUsDescription"),
  };
}

export default async function WorkWithUsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("workWithUs");

  return (
    <>
      <Hero
        title={t("title")}
        image="https://www.laminam.com/wp-content/uploads/2023/09/People_2.jpg"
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
        image="https://www.laminam.com/wp-content/uploads/2023/09/Laminam_HQ-768x1024.jpg"
        alt={t("title")}
      />

      <RecallSection
        eyebrow={t("emailLabel")}
        title={t("ctaLabel")}
        body={t("note")}
        action={
          <CtaButton href={`mailto:${site.email}`} target="_blank">
            {t("ctaLabel")}
          </CtaButton>
        }
      />
    </>
  );
}
