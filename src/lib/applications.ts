import { products, type Product } from "./products";

export type Application = {
  slug: string;
  nameKey: string;
  descriptionKey: string;
  image: string;
  productSlugs: string[];
};

export const applications: Application[] = [
  {
    slug: "kitchen-worktops",
    nameKey: "kitchenWorktops",
    descriptionKey: "kitchenWorktops",
    image: "/images/home/countertop.webp",
    productSlugs: ["sabbia", "noir-desir", "venato", "michelangelo", "cristallo-gold"],
  },
  {
    slug: "flooring",
    nameKey: "flooring",
    descriptionKey: "flooring",
    image: "/images/home/big-slabs.webp",
    productSlugs: ["altissimo", "pietra-grey", "sahara-noir", "bianco-a-spacco"],
  },
  {
    slug: "wall-cladding",
    nameKey: "wallCladding",
    descriptionKey: "wallCladding",
    image: "/images/home/vanities.webp",
    productSlugs: ["statuarietto", "bianco-lasa", "nero-greco", "pietra-di-savoia-grigia"],
  },
  {
    slug: "exterior-facade-cladding",
    nameKey: "exteriorFacade",
    descriptionKey: "exteriorFacade",
    image: "/images/about/vision.webp",
    productSlugs: ["pietra-di-savoia-antracite", "pietra-grey", "diamind-cream"],
  },
  {
    slug: "furnishing-elements",
    nameKey: "furnishing",
    descriptionKey: "furnishing",
    image: "/images/about/focus.webp",
    productSlugs: ["cristallo-gold", "bianco-assoluto", "nero-a-spacco"],
  },
  {
    slug: "balcony-railing-covers",
    nameKey: "balconyRailing",
    descriptionKey: "balconyRailing",
    image: "/images/about/why.webp",
    productSlugs: ["pietra-di-savoia-grigia", "venato", "bianco-lasa"],
  },
];

export function getApplication(slug: string) {
  return applications.find((a) => a.slug === slug);
}

export function getApplicationProducts(app: Application) {
  return app.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}
