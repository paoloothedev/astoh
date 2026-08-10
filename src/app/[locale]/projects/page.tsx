import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { IndexHero } from "@/components/index-hero";
import { ProjectIndex } from "@/components/sections/project-index";
import { RecallSection } from "@/components/sections/recall-section";
import { CtaButton } from "@/components/ui/cta-button";
import { projects } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("projects"),
    description: t("projectsDescription"),
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const ht = await getTranslations("home");

  return (
    <>
      <IndexHero
        title={t("title")}
        count={projects.length}
        countLabel={t("countLabel")}
      />
      <div style={{ paddingTop: "max(32px,min(64px,3.3333333333vw))" }}>
        <div className="l-container">
          <ProjectIndex />
        </div>
      </div>
      <RecallSection
        eyebrow={ht("partnersEyebrow")}
        title={ht("ctaTitle")}
        body={ht("ctaSubtitle")}
        action={<CtaButton href="/contact-us">{ht("ctaButton")}</CtaButton>}
      />
    </>
  );
}
