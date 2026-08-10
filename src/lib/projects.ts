export type Project = {
  slug: string;
  titleKey: string;
  locationKey: string;
  categoryKey: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "jeddah-private-villa",
    titleKey: "p1Title",
    locationKey: "p1Location",
    categoryKey: "p1Category",
    image: "/images/home/countertop.webp",
  },
  {
    slug: "riyadh-corporate-hq",
    titleKey: "p2Title",
    locationKey: "p2Location",
    categoryKey: "p2Category",
    image: "/images/home/big-slabs.webp",
  },
  {
    slug: "dammam-waterfront-residence",
    titleKey: "p3Title",
    locationKey: "p3Location",
    categoryKey: "p3Category",
    image: "/images/home/vanities.webp",
  },
  {
    slug: "al-ula-boutique-hotel",
    titleKey: "p4Title",
    locationKey: "p4Location",
    categoryKey: "p4Category",
    image: "/images/about/vision.webp",
  },
  {
    slug: "jeddah-penthouse",
    titleKey: "p5Title",
    locationKey: "p5Location",
    categoryKey: "p5Category",
    image: "/images/products/statuarietto.webp",
  },
  {
    slug: "eastern-province-showroom",
    titleKey: "p6Title",
    locationKey: "p6Location",
    categoryKey: "p6Category",
    image: "/images/products/noir-desir.webp",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
