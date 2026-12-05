import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, makeTx } from "@/lib/i18n";
import { NewsIndexPage } from "@/components/site/pages/NewsPages";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const c = await getContent();
  return { title: String(makeTx(locale, c.texts)("newsTitle")), alternates: { canonical: `/${locale}/news`, languages: { en: "/en/news", ar: "/ar/news" } } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  return <NewsIndexPage lang={locale} c={await getContent()} />;
}
