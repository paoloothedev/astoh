import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, makeTx } from "@/lib/i18n";
import HomePage from "@/components/site/pages/HomePage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const c = await getContent();
  const tx = makeTx(locale, c.texts);
  return {
    title: { absolute: "ASTOH - " + (locale === "ar" ? "أسطح الحجر الفاخرة" : "Premium Stone Surfaces") },
    alternates: { canonical: "/" + locale + "", languages: { en: "/en", ar: "/ar" } },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return <HomePage lang={locale} c={c} />;
}
