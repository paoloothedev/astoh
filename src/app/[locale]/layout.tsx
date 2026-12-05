import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { LOCALES, isLang } from "@/lib/i18n";
import Shell from "@/components/site/Shell";
import "../astoh.css";

const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--f-ar", display: "swap" });

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://astoh.sa"),
  title: { default: "ASTOH - Premium Stone Surfaces", template: "%s | ASTOH" },
  description: "ASTOH - premium countertops, vanities and slabs crafted in Saudi Arabia since 2015. Exclusive Saudi distributor of Laminam surfaces.",
  icons: { icon: "/logo.png" },
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={alexandria.variable}>
      <body>
        <Shell lang={locale} site={c.site} texts={c.texts}>{children}</Shell>
      </body>
    </html>
  );
}
