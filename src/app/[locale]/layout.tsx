import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { LOCALES, isLang } from "@/lib/i18n";
import { jsonLd, orgLd } from "@/lib/site";
import Shell from "@/components/site/Shell";
import "../astoh.css";

const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--f-ar", display: "swap", preload: false });

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const ar = locale === "ar";
  const name = ar ? "أسطح" : "ASTOH";
  const description = ar
    ? "أسطح — أسطح عمل ووحدات حمّام وألواح حجرية فاخرة تُصنع في المملكة العربية السعودية منذ 2015. الموزّع الحصري لأسطح Laminam في المملكة."
    : "ASTOH - premium countertops, vanities and slabs crafted in Saudi Arabia since 2015. Exclusive Saudi distributor of Laminam surfaces.";
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://astoh.sa"),
    title: { default: ar ? "أسطح | أسطح الحجر الفاخرة" : "ASTOH - Premium Stone Surfaces", template: "%s | " + name },
    description,
    icons: { icon: "/logo.png" },
    openGraph: { type: "website", siteName: name, locale: ar ? "ar_SA" : "en_US", images: [{ url: "/logo.png" }] },
    twitter: { card: "summary_large_image" },
    alternates: { types: { "text/plain": "/llms.txt" } },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={alexandria.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(orgLd(c))} />
        <Shell lang={locale} site={c.site} texts={c.texts}>{children}</Shell>
      </body>
    </html>
  );
}
