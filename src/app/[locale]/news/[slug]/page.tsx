import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { news, getArticle, getMoreArticles } from "@/lib/news";
import { NewsDetail } from "@/components/sections/news-detail";
import { LatestNews } from "@/components/sections/latest-news";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    news.map((n) => ({ locale, slug: n.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(slug);
  const t = await getTranslations({ locale, namespace: "news" });
  if (!article) return {};

  return {
    title: t(article.titleKey),
    description: t(article.introKey),
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getArticle(slug);
  if (!article) notFound();

  const t = await getTranslations("news");
  const related = getMoreArticles(article.slug);

  return (
    <>
      <NewsDetail article={article} />

      <LatestNews
        title={t("related")}
        readAllLabel={t("readAll")}
        readAllHref="/news"
        items={related.map((n) => ({
          title: t(n.titleKey),
          image: n.image,
          tag: t(n.categoryKey),
          date: t(n.dateKey),
          href: `/news/${n.slug}`,
        }))}
      />
    </>
  );
}
