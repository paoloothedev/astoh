import Image from "next/image";
import { getTranslations } from "next-intl/server";

import type { NewsArticle } from "@/lib/news";
import { Reveal } from "@/components/motion/reveal";
import { QuoteSection } from "@/components/sections/quote-section";

export async function NewsDetail({
  article,
}: {
  article: NewsArticle;
}) {
  const t = await getTranslations("news");

  return (
    <>
      <section className="border-b border-border/50 pb-16 pt-36 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <div>
              <h1 className="l-display-4 font-heading font-medium text-balance">
                {t(`${article.titleKey}`)}
              </h1>
              <div className="l-label mt-5 text-muted-foreground">
                {t(`${article.dateKey}`)}
              </div>
              <div className="mt-4">
                <span className="l-label inline-flex items-center bg-primary/15 px-3 py-1 text-primary">
                  {t(`${article.categoryKey}`)}
                </span>
              </div>
            </div>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t(`${article.introKey}`)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <div className="relative aspect-[3/4] overflow-hidden bg-card">
              <Image
                src={article.image}
                alt={t(`${article.titleKey}`)}
                fill
                sizes="(max-width: 900px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="mx-auto mt-12 max-w-2xl space-y-6">
            {article.bodyKeys.map((key, i) => (
              <Reveal key={key} delay={i * 0.03}>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {t(key)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {article.quoteKey ? (
        <QuoteSection quote={t(article.quoteKey)} />
      ) : null}
    </>
  );
}
