import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { IndexHero } from "@/components/index-hero";
import { NewsIndex } from "@/components/sections/news-index";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";
import { news } from "@/lib/news";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("news"),
    description: t("newsDescription"),
  };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("news");
  const ht = await getTranslations("home");

  return (
    <>
      <IndexHero
        title={t("title")}
        count={news.length}
        countLabel={t("countLabel")}
      />
      <div style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
        <div className="l-container">
          <NewsIndex />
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
