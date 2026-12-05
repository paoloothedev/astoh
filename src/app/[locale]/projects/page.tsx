import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, makeTx } from "@/lib/i18n";
import ProjectsPage from "@/components/site/pages/ProjectsPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};
  const c = await getContent();
  const tx = makeTx(locale, c.texts);
  return {
    title: String(tx("pProjects")),
    alternates: { canonical: "/" + locale + "/projects", languages: { en: "/en/projects", ar: "/ar/projects" } },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLang(locale)) notFound();
  const c = await getContent();
  return <ProjectsPage lang={locale} c={c} />;
}
