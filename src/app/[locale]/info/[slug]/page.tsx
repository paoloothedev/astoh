import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, loc } from "@/lib/i18n";
import InfoPageView from "@/components/site/pages/InfoPageView";

type P = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = true;

export async function generateStaticParams() {
  const c = await getContent();
  return ["en", "ar"].flatMap((locale) => c.pages.map((p) => ({ locale, slug: p.id })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLang(locale)) return {};
  const p = (await getContent()).pages.find((x) => x.id === slug);
  if (!p) return {};
  return { title: loc(locale, p, "title"), description: loc(locale, p, "intro"), alternates: { canonical: `/${locale}/info/${slug}`, languages: { en: `/en/info/${slug}`, ar: `/ar/info/${slug}` } } };
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  if (!c.pages.some((x) => x.id === slug)) notFound();
  return <InfoPageView lang={locale} c={c} slug={slug} />;
}
