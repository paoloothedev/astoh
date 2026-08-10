import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { IndexHero } from "@/components/index-hero";
import { ProductGrid } from "@/components/product-grid";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";
import { products } from "@/lib/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("products"),
    description: t("productsDescription"),
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("productsIndex");
  const ht = await getTranslations("home");

  return (
    <>
      <IndexHero
        title={t("title")}
        count={products.length}
        countLabel={t("surfaces")}
      />
      <div style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
        <div className="l-container">
          <ProductGrid />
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
