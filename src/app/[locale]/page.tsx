import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { homeFeatureds, products } from "@/lib/products";
import { CoverHero, type CoverSlide } from "@/components/sections/cover-hero";
import { TypoSection } from "@/components/sections/typo-section";
import { TypoImageSm } from "@/components/sections/typo-image-sm";
import { ImageDouble } from "@/components/sections/image-double";
import { FramesSection, type FrameCard } from "@/components/sections/frames-section";
import { CarouselSection } from "@/components/sections/carousel-section";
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
  const pt = await getTranslations("products");
  const ft = await getTranslations("product.finish");

  const stats = [
    { value: t("statSinceValue"), label: t("statSince") },
    { value: t("statCitiesValue"), label: t("statCities") },
    { value: t("statWorkforceValue"), label: t("statWorkforce") },
  ];

  const toFrameCard = (slug: string): FrameCard => {
    const p = products.find((x) => x.slug === slug);
    return {
      slug: p?.slug ?? slug,
      image: p?.image ?? "/images/home/big-slabs.webp",
      title: pt(`${p?.nameKey ?? slug}.name`),
      meta: ft(p?.finish ?? "matt"),
    };
  };

  const coverSlides: CoverSlide[] = [
    {
      image: "/images/home/countertop.webp",
      alt: t("countertopsTitle"),
      cta: { label: t("countertopsTitle"), href: "/applications/kitchen-worktops" },
    },
    {
      image: "/images/home/vanities.webp",
      alt: t("vanitiesTitle"),
      cta: { label: t("vanitiesTitle"), href: "/products" },
    },
    {
      image: "/images/home/big-slabs.webp",
      alt: t("bigSlabsTitle"),
      cta: { label: t("bigSlabsTitle"), href: "/collections" },
    },
    {
      image: "/images/home/showroom-lifestyle.webp",
      alt: t("showroomLifestyleTitle"),
      cta: { label: t("showroomLifestyleTitle"), href: "/locations-and-showrooms" },
    },
    {
      image: "/images/home/seasonal-campaign.webp",
      alt: t("seasonalCampaignTitle"),
      cta: { label: t("seasonalCampaignTitle"), href: "/products" },
    },
  ];

  const apps = [
    { id: "worktops", label: t("appKitchenWorktops"), cards: products.slice(0, 5).map((p) => toFrameCard(p.slug)) },
    { id: "flooring", label: t("appFlooring"), cards: products.slice(5, 11).map((p) => toFrameCard(p.slug)) },
    { id: "cladding", label: t("appWallCladding"), cards: homeFeatureds.map((p) => toFrameCard(p.slug)) },
    { id: "slabs", label: t("appBigSlabs"), cards: products.slice(11, 17).map((p) => toFrameCard(p.slug)) },
  ];

  const serviceSlides = [
    {
      image: "/images/home/countertop.webp",
      alt: t("countertopsTitle"),
      title: t("countertopsTitle"),
      body: t("countertopsDesc"),
      href: "/applications/kitchen-worktops",
    },
    {
      image: "/images/home/vanities.webp",
      alt: t("vanitiesTitle"),
      title: t("vanitiesTitle"),
      body: t("vanitiesDesc"),
      href: "/products",
    },
    {
      image: "/images/home/big-slabs.webp",
      alt: t("bigSlabsTitle"),
      title: t("bigSlabsTitle"),
      body: t("bigSlabsDesc"),
      href: "/collections",
    },
    {
      image: "/images/about/focus.webp",
      alt: t("whyTitle"),
      title: t("whyTitle"),
      body: t("featuredSubtitle"),
      href: "/about",
    },
  ];

  const newsItems: NewsItem[] = [
    { title: t("newsItem1Title"), image: "/images/home/countertop.webp", tag: t("newsTag"), date: t("newsItem1Date") },
    { title: t("newsItem2Title"), image: "/images/home/big-slabs.webp", tag: t("newsTag"), date: t("newsItem2Date") },
    { title: t("newsItem3Title"), image: "/images/home/vanities.webp", tag: t("newsTag"), date: t("newsItem3Date") },
    { title: t("newsItem4Title"), image: "/images/about/why.webp", tag: t("newsTag"), date: t("newsItem4Date") },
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
        poster="/images/home/big-slabs.webp"
        posterAlt={t("typoImageTitle")}
        className="band-slate border-y border-border/40"
      />

      <FramesSection eyebrow={t("categoriesTitle")} title={t("categoriesSubtitle")} tabs={apps} />

      <ImageDouble
        eyebrow={t("whyTitle")}
        title={t("whyText")}
        heading={t("whyTitle")}
        body={t("featuredSubtitle")}
        image="/images/about/why.webp"
        alt={t("whyTitle")}
        mediaSecondary="/images/home/big-slabs.webp"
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

      <LatestNews
        title={t("newsTitle")}
        readAllLabel={t("newsReadAll")}
        readAllHref="/news"
        items={newsItems}
      />
    </>
  );
}
