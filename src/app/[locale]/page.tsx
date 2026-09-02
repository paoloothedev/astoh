import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { collections, getCollectionProducts } from "@/lib/collections";
import { CoverHero, type CoverSlide } from "@/components/sections/cover-hero";
import { TypoSection } from "@/components/sections/typo-section";
import { TypoImageSm } from "@/components/sections/typo-image-sm";
import { ImageDouble } from "@/components/sections/image-double";
import { FramesSection } from "@/components/sections/frames-section";
import { CarouselSection } from "@/components/sections/carousel-section";
import { BrandStrip } from "@/components/sections/brand-strip";
import { LatestNews, type NewsItem } from "@/components/sections/latest-news";
import { CtaButton } from "@/components/ui/cta-button";
import { ServiceCard } from "@/components/service-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const ct = await getTranslations("collections");

  const stats = [
    { value: t("statSinceValue"), label: t("statSince") },
    { value: t("statCitiesValue"), label: t("statCities") },
    { value: t("statWorkforceValue"), label: t("statWorkforce") },
  ];

  const coverSlides: CoverSlide[] = [
    {
      image: "https://www.laminam.com/wp-content/uploads/2026/07/Laminam_Kinobi_01_Kuri_Sugi_Pietra-di-Gre-Fine_Living-768x1080.jpg",
      alt: t("countertopsTitle"),
      cta: { label: t("countertopsTitle"), href: "/applications/kitchen-worktops" },
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2026/07/Laminam_RARE_05_Pietra-di-Gre-Fine_Pietra-di-Gre_part_4-768x1080.jpg",
      alt: t("vanitiesTitle"),
      cta: { label: t("vanitiesTitle"), href: "/products" },
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2024/09/Laminam_Slate_02-Burgundi_Part_B_Anteprima-01-768x1080.jpg",
      alt: t("bigSlabsTitle"),
      cta: { label: t("bigSlabsTitle"), href: "/collections" },
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2024/04/Laminam_Gemini_05-Acero_FloraLuce-768x1080.jpg",
      alt: t("showroomLifestyleTitle"),
      cta: { label: t("showroomLifestyleTitle"), href: "/locations-and-showrooms" },
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2026/02/home_page_spotTV-senza-emittenti-768x1080.jpg",
      alt: t("seasonalCampaignTitle"),
      cta: { label: t("seasonalCampaignTitle"), href: "/products" },
    },
  ];

  const collectionTabs = collections.map((c) => ({
    id: c.slug,
    label: ct(`${c.nameKey}.name`),
    cards: [
      {
        slug: c.slug,
        image: c.image,
        title: ct(`${c.nameKey}.name`),
        meta: `${getCollectionProducts(c).length} ${ct("count")}`,
        href: `/collections/${c.slug}`,
      },
    ],
  }));

  const serviceSlides = [
    {
      image: "https://www.laminam.com/wp-content/uploads/2023/09/Restaurant-ShefTerrace-Ukraine12.jpg",
      alt: t("countertopsTitle"),
      title: t("countertopsTitle"),
      body: t("countertopsDesc"),
      href: "/applications/kitchen-worktops",
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2023/08/Diamond_Onice_Grigio_render-1024x1321.jpg",
      alt: t("vanitiesTitle"),
      title: t("vanitiesTitle"),
      body: t("vanitiesDesc"),
      href: "/products",
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg",
      alt: t("bigSlabsTitle"),
      title: t("bigSlabsTitle"),
      body: t("bigSlabsDesc"),
      href: "/collections",
    },
    {
      image: "https://www.laminam.com/wp-content/uploads/2023/09/People_2.jpg",
      alt: t("whyTitle"),
      title: t("whyTitle"),
      body: t("featuredSubtitle"),
      href: "/about",
    },
  ];

  const newsItems: NewsItem[] = [
    { title: t("newsItem1Title"), image: "https://www.laminam.com/wp-content/uploads/2025/03/WebSite_SaveTheDate_SDM25_1200x1200px_su.jpg", tag: t("newsTag"), date: t("newsItem1Date") },
    { title: t("newsItem2Title"), image: "https://www.laminam.com/wp-content/uploads/2023/09/template-Magazine-4-1.jpg", tag: t("newsTag"), date: t("newsItem2Date") },
    { title: t("newsItem3Title"), image: "https://www.laminam.com/wp-content/uploads/2023/08/referenze-layout-1.jpg", tag: t("newsTag"), date: t("newsItem3Date") },
    { title: t("newsItem4Title"), image: "https://www.laminam.com/wp-content/uploads/2022/03/template-headers3.jpg", tag: t("newsTag"), date: t("newsItem4Date") },
  ];

  return (
    <>
      <CoverHero
        slides={coverSlides}
        words={t.raw("heroWords") as string[]}
        eyebrow={`ASTOH — ${t("statSinceValue")}`}
        subtitle={t("heroSubtitle")}
      />

      <TypoSection
        eyebrow={t("categoriesTitle")}
        title={t("categoriesSubtitle")}
        body={t("heroSubtitle")}
        action={
          <CtaButton href="/products" tone="light">
            {t("viewAll")}
          </CtaButton>
        }
      />

      <TypoImageSm
        title={t("typoImageTitle")}
        body={t("typoImageBody")}
        action={
          <CtaButton href="/products" tone="light">
            {t("typoImageCta")}
          </CtaButton>
        }
        video={"/videos/brand.mp4"}
        poster="https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg"
        posterAlt={t("typoImageTitle")}
        className="band-slate border-y border-border/40"
      />

      <FramesSection eyebrow={t("categoriesTitle")} title={t("categoriesSubtitle")} tabs={collectionTabs} />

      <ImageDouble
        eyebrow={t("whyTitle")}
        title={t("whyText")}
        heading={t("whyTitle")}
        body={t("featuredSubtitle")}
        image="https://www.laminam.com/wp-content/uploads/2025/07/Faraone_Ninfa_Gres_00106-R-1-1024x1365.jpg"
        alt={t("whyTitle")}
        mediaSecondary="https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg"
        mediaSecondaryAlt={t("bigSlabsTitle")}
        stats={stats}
        action={
          <CtaButton href="/about" tone="light">
            {t("aboutCta")}
          </CtaButton>
        }
        className="band-slate border-y border-border/40"
      />

      <CarouselSection eyebrow={t("featuredTitle")} title={t("servicesTitle")}>
        {serviceSlides.map((s) => (
          <ServiceCard
            key={s.title}
            image={s.image}
            alt={s.alt}
            title={s.title}
            body={s.body}
            href={s.href}
          />
        ))}
      </CarouselSection>

      <BrandStrip className="band-slate border-y border-border/40" />

      <LatestNews
        title={t("newsTitle")}
        readAllLabel={t("newsReadAll")}
        readAllHref="/news"
        items={newsItems}
      />
    </>
  );
}
