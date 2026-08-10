import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { faqGroups } from "@/lib/faq";
import { AccordionSection } from "@/components/sections/accordion-section";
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
    title: t("faq"),
    description: t("faqDescription"),
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const ht = await getTranslations("home");

  const groups = faqGroups.map((group) => ({
    label: t(group.titleKey),
    items: group.items.map((item) => ({
      question: t(item.questionKey),
      answer: t(item.answerKey),
    })),
  }));

  return (
    <>
      <AccordionSection eyebrow={t("eyebrow")} title={t("title")} groups={groups} />
      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
