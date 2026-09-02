import type { Metadata } from "next";
import { Montserrat, Outfit, Cairo } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FooterReveal } from "@/components/layout/footer-reveal";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll";
import "../globals.css";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: "ASTOH | Premium Stone Manufacturer",
    template: "%s | ASTOH",
  },
  description:
    "ASTOH is a leading stone manufacturer in Saudi Arabia and the exclusive distributor of Laminam® Italian large-format porcelain slabs, offering premium countertops, vanities and surfaces of unmatched quality.",
  keywords: [
    "ASTOH",
    "Laminam",
    "Laminam Saudi Arabia",
    "Italian porcelain slabs",
    "Countertops",
    "Stone Manufacturer",
    "Saudi Arabia",
    "Vanities",
    "Slabs",
    "GPM Stone",
  ],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "ASTOH | Premium Stone Manufacturer",
    description:
      "Ranked among the best stone manufacturers in the world, headquartered in Dammam, Saudi Arabia.",
    type: "website",
    locale: "en_US",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`dark ${montserrat.variable} ${outfit.variable} ${cairo.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <NextIntlClientProvider messages={messages}>
          <TooltipProvider delay={200}>
            <SmoothScrollProvider>
              <div className="main__wrapper">
                <Navbar />
                <main className="flex-1">{children}</main>
              </div>
              <FooterReveal>
                <Footer />
              </FooterReveal>
              <WhatsAppButton />
              <CustomCursor />
              <Toaster position="bottom-right" richColors />
            </SmoothScrollProvider>
          </TooltipProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
