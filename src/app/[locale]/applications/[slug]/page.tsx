import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { applications, getApplication } from "@/lib/applications";
import { Hero } from "@/components/hero";
import { SurfaceIndex } from "@/components/sections/surface-index";
import { RecallSection } from "@/components/sections/recall-section";
import { RollLink } from "@/components/ui/roll-link";
import { CtaButton } from "@/components/ui/cta-button";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    applications.map((a) => ({ locale, slug: a.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const app = getApplication(slug);
  const t = await getTranslations({ locale, namespace: "applications" });
  if (!app) return {};

  return {
    title: t(`${app.nameKey}.name`),
    description: t(`${app.descriptionKey}.description`),
  };
}

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const app = getApplication(slug);
  if (!app) notFound();

  const t = await getTranslations("applications");
  const ht = await getTranslations("home");
  const name = t(`${app.nameKey}.name`);
  const desc = t(`${app.descriptionKey}.description`);

  return (
    <>
      <Hero
        title={name}
        intro={desc}
        introAlign="left"
        image={app.image}
        imageAlt={name}
        imageAspect="16-9"
        imageFull
        imagePriority
      />

      {app.productSlugs.length > 0 ? (
        <section className="border-t border-border/40 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RollLink
              href="/applications"
              className="l-label mb-10 text-muted-foreground hover:text-primary"
            >
              {t("back")}
            </RollLink>
            <SurfaceIndex slugs={app.productSlugs} />
          </div>
        </section>
      ) : null}

      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
