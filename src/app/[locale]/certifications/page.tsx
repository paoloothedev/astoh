import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BadgeCheck, ShieldCheck, Leaf, Award } from "lucide-react";

import { Hero } from "@/components/hero";
import { HighlightsSection } from "@/components/sections/highlights-section";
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
    title: t("certifications"),
    description: t("certificationsDescription"),
  };
}

export default async function CertificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("certifications");
  const ht = await getTranslations("home");

  const highlights = [
    { icon: BadgeCheck, title: t("title") },
    { icon: ShieldCheck, title: t("subtitle") },
    { icon: Leaf, title: t("body2") },
    { icon: Award, title: t("body1") },
  ];

  return (
    <>
      <Hero
        title={t("title")}
        image="/images/home/countertop.webp"
        imageAlt={t("title")}
        imageAspect="16-9"
        imageFull
        imagePriority
      />
      <HighlightsSection eyebrow={t("eyebrow")} title={t("title")} items={highlights} />
      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
