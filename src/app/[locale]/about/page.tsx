import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/hero";
import { ImageDouble } from "@/components/sections/image-double";
import { CtaBand } from "@/components/sections/cta-band";
import { CtaButton } from "@/components/ui/cta-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("about"),
    description: t("aboutDescription"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const ht = await getTranslations("home");

  const stats = [
    { value: ht("statSinceValue"), label: ht("statSince") },
    { value: ht("statCitiesValue"), label: ht("statCities") },
    { value: ht("statWorkforceValue"), label: ht("statWorkforce") },
  ];

  const sections = [
    {
      eyebrow: t("why"),
      title: t("found"),
      body: null as string | null,
      image: "https://www.laminam.com/wp-content/uploads/2023/09/People3-768x1024.jpg",
      alt: "ASTOH",
      flip: false,
      stats: null as typeof stats | null,
    },
    {
      eyebrow: t("vision"),
      title: t("vision"),
      body: t("visionDescription"),
      image: "https://www.laminam.com/wp-content/uploads/2023/09/Laminam_HQ-768x1024.jpg",
      alt: "ASTOH Vision",
      flip: true,
      stats,
    },
    {
      eyebrow: t("focus"),
      title: t("focus"),
      body: t("focusDescription"),
      image: "https://www.laminam.com/wp-content/uploads/2023/09/People4-768x1024.jpg",
      alt: "ASTOH Focus",
      flip: false,
      stats: null,
    },
  ];

  return (
    <>
      <Hero
        title={t("title")}
        image="https://www.laminam.com/wp-content/uploads/2023/09/People_2.jpg"
        imageAlt={t("title")}
        imagePriority
        heading={t("heroHeading")}
      >
        <p className="l-body-2 text-muted-foreground">{t("heroBody")}</p>
        <p className="mt-4 border-s border-primary/50 ps-4 text-sm text-foreground/80">
          {t("distributorLine")}
        </p>
      </Hero>

      {sections.map((s) => (
        <ImageDouble
          key={s.eyebrow}
          eyebrow={s.eyebrow}
          title={s.title}
          body={s.body ?? undefined}
          image={s.image}
          alt={s.alt}
          flip={s.flip}
          stats={s.stats ?? undefined}
          className={s.flip ? "band-slate border-y border-border/40" : undefined}
        />
      ))}

      <CtaBand
        title={ht("ctaTitle")}
        subtitle={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
        className="band-slate"
      />
    </>
  );
}
