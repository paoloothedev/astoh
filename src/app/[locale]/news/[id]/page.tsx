import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, loc } from "@/lib/i18n";
import { articleLd, jsonLd } from "@/lib/site";
import { NewsDetailPage } from "@/components/site/pages/NewsPages";

type P = { params: Promise<{ locale: string; id: string }> };
export const dynamicParams = true;

export async function generateStaticParams() {
  const c = await getContent();
  return ["en", "ar"].flatMap((locale) => c.news.map((n) => ({ locale, id: n.id })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLang(locale)) return {};
  const n = (await getContent()).news.find((x) => x.id === id);
  if (!n) return {};
  return { title: loc(locale, n, "title"), description: loc(locale, n, "body").slice(0, 155), alternates: { canonical: `/${locale}/news/${id}`, languages: { en: `/en/news/${id}`, ar: `/ar/news/${id}` } } };
}

export default async function Page({ params }: P) {
  const { locale, id } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  if (!c.news.some((x) => x.id === id)) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd(locale, c.news.find((x) => x.id === id)!))} />
      <NewsDetailPage lang={locale} c={c} id={id} />
    </>
  );
}
