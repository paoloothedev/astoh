import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, makeTx } from "@/lib/i18n";
import { jsonLd, productsLd } from "@/lib/site";
import ProductsPage from "@/components/site/pages/ProductsPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const c = await getContent();
  const tx = makeTx(locale, c.texts);
  return {
    title: String(tx("pProducts")),
    alternates: { canonical: "/" + locale + "/products", languages: { en: "/en/products", ar: "/ar/products" } },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(productsLd(locale, c))} />
      <ProductsPage lang={locale} c={c} />
    </>
  );
}
