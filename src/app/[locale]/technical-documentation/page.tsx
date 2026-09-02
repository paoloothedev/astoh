import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { downloads } from "@/lib/downloads";
import { Hero } from "@/components/hero";
import { DownloadSection } from "@/components/sections/download-section";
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
    title: t("technicalDocumentation"),
    description: t("technicalDocumentationDescription"),
  };
}

export default async function TechnicalDocsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("downloads");
  const ht = await getTranslations("home");

  const items = downloads.map((d) => ({
    title: t(d.titleKey),
    file: t(d.fileKey),
    href: d.href,
    format: d.format,
    size: d.size,
  }));

  return (
    <>
      <Hero title={t("title")} upper />
      <DownloadSection eyebrow={t("eyebrow")} title={t("title")} items={items} />
      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
