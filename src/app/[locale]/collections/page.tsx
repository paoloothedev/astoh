import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { IndexHero } from "@/components/index-hero";
import { CollectionIndex } from "@/components/sections/collection-index";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";
import { collections } from "@/lib/collections";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("collections"),
    description: t("collectionsDescription"),
  };
}

export default async function CollectionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("collections");
  const ht = await getTranslations("home");

  return (
    <>
      <IndexHero
        title={t("title")}
        count={collections.length}
        countLabel={t("countLabel")}
      />
      <div style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
        <div className="l-container">
          <CollectionIndex />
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
