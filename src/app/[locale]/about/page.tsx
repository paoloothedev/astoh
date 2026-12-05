import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, makeTx } from "@/lib/i18n";
import AboutPage from "@/components/site/pages/AboutPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const c = await getContent();
  const tx = makeTx(locale, c.texts);
  return {
    title: String(tx("pAbout")),
    alternates: { canonical: "/" + locale + "/about", languages: { en: "/en/about", ar: "/ar/about" } },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return <AboutPage lang={locale} c={c} />;
}
