export type NewsArticle = {
  slug: string;
  titleKey: string;
  categoryKey: string;
  dateKey: string;
  image: string;
  introKey: string;
  bodyKeys: string[];
  quoteKey?: string;
};

export const news: NewsArticle[] = [
  {
    slug: "astoh-at-the-salone-del-mobile",
    titleKey: "n1Title",
    categoryKey: "n1Category",
    dateKey: "n1Date",
    image: "https://www.laminam.com/wp-content/uploads/2025/03/WebSite_SaveTheDate_SDM25_1200x1200px_su.jpg",
    introKey: "n1Intro",
    bodyKeys: ["n1Body1", "n1Body2", "n1Body3"],
    quoteKey: "n1Quote",
  },
  {
    slug: "new-arrivals-big-slab-collection",
    titleKey: "n2Title",
    categoryKey: "n2Category",
    dateKey: "n2Date",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/template-Magazine-4-1.jpg",
    introKey: "n2Intro",
    bodyKeys: ["n2Body1", "n2Body2"],
  },
  {
    slug: "astoh-among-the-best-stone-manufacturers",
    titleKey: "n3Title",
    categoryKey: "n3Category",
    dateKey: "n3Date",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/referenze-layout-1.jpg",
    introKey: "n3Intro",
    bodyKeys: ["n3Body1", "n3Body2", "n3Body3"],
    quoteKey: "n3Quote",
  },
  {
    slug: "behind-the-surface-our-production-process",
    titleKey: "n4Title",
    categoryKey: "n4Category",
    dateKey: "n4Date",
    image: "https://www.laminam.com/wp-content/uploads/2022/03/template-headers3.jpg",
    introKey: "n4Intro",
    bodyKeys: ["n4Body1", "n4Body2"],
  },
  {
    slug: "marble-and-ceramic-a-timeless-dialogue",
    titleKey: "n5Title",
    categoryKey: "n5Category",
    dateKey: "n5Date",
    image: "https://www.laminam.com/wp-content/uploads/2023/11/SecondoImportThron_Private-House_Villa-Saint-Jean-Cap_Ferrat_France_5.jpg",
    introKey: "n5Intro",
    bodyKeys: ["n5Body1", "n5Body2", "n5Body3"],
  },
  {
    slug: "shaping-spaces-with-natural-stone",
    titleKey: "n6Title",
    categoryKey: "n6Category",
    dateKey: "n6Date",
    image: "https://www.laminam.com/wp-content/uploads/2024/03/Laminam-Noir-Desir-Media-Wall-@mannlikeraj_kitchens-and-@glhosskitchens.jpg",
    introKey: "n6Intro",
    bodyKeys: ["n6Body1", "n6Body2"],
    quoteKey: "n6Quote",
  },
  {
    slug: "the-science-behind-durable-surfaces",
    titleKey: "n7Title",
    categoryKey: "n7Category",
    dateKey: "n7Date",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/template-Magazine-3.jpg",
    introKey: "n7Intro",
    bodyKeys: ["n7Body1", "n7Body2", "n7Body3"],
  },
  {
    slug: "astoh-inaugurates-new-showroom-in-jeddah",
    titleKey: "n8Title",
    categoryKey: "n8Category",
    dateKey: "n8Date",
    image: "https://www.laminam.com/wp-content/uploads/2024/12/Nagoya_Showroom_Laminam16.jpg",
    introKey: "n8Intro",
    bodyKeys: ["n8Body1", "n8Body2"],
  },
];

export function getArticle(slug: string) {
  return news.find((n) => n.slug === slug);
}

export function getMoreArticles(slug: string, count = 2) {
  const index = news.findIndex((n) => n.slug === slug);
  if (index === -1) return news.slice(0, count);
  const rest = news.filter((_, i) => i !== index);
  return [...rest.slice(index), ...rest.slice(0, index)].slice(0, count);
}
