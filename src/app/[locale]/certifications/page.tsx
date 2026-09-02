import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download } from "lucide-react";

import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion/reveal";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("certifications"),
    description: t("certificationsDescription"),
  };
}

export default async function CertificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("certifications");
  const ht = await getTranslations("home");

  const certs = [
    { code: t("c1Code"), title: t("c1Title"), desc: t("c1Desc") },
    { code: t("c2Code"), title: t("c2Title"), desc: t("c2Desc") },
    { code: t("c3Code"), title: t("c3Title"), desc: t("c3Desc") },
    { code: t("c4Code"), title: t("c4Title"), desc: t("c4Desc") },
    { code: t("c5Code"), title: t("c5Title"), desc: t("c5Desc") },
  ];

  return (
    <>
      <Hero
        title={t("title")}
        image="https://www.laminam.com/wp-content/uploads/2023/09/immagini-certificazioni.jpg"
        imageAlt={t("title")}
        imageAspect="16-9"
        imageFull
        imagePriority
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="l-label mb-4 text-muted-foreground">{t("eyebrow")}</p>
            <h2 className="l-display-3 max-w-3xl font-heading font-medium text-balance">
              {t("heroHeading")}
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>{t("body1")}</p>
              <p>{t("body2")}</p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-3">
            {certs.map((cert, i) => (
              <Reveal key={cert.code} delay={(i % 3) * 0.05}>
                <div className="flex h-full flex-col bg-background p-8">
                  <p className="l-label text-primary">{cert.code}</p>
                  <h3 className="mt-3 font-heading text-xl font-medium">
                    {cert.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {cert.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-border/60 p-8 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-heading text-xl font-medium">
                  {t("profileTitle")}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {t("profileDesc")}
                </p>
              </div>
              <a
                href="/downloads/company-profile.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 shrink-0 items-center gap-2.5 border border-foreground/25 px-6 transition-colors hover:border-primary hover:text-primary"
              >
                <Download className="size-4" aria-hidden />
                <span className="l-label">{t("profileFile")}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}