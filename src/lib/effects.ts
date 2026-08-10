import { products, type Product } from "./products";

export type Effect = {
  slug: string;
  nameKey: string;
  descriptionKey: string;
  image: string;
  productSlugs: string[];
};

export const effects: Effect[] = [
  {
    slug: "concrete",
    nameKey: "concrete",
    descriptionKey: "concrete",
    image: "/images/products/pietra-grey.webp",
    productSlugs: [],
  },
  {
    slug: "marble",
    nameKey: "marble",
    descriptionKey: "marble",
    image: "/images/products/statuarietto.webp",
    productSlugs: [
      "statuarietto",
      "altissimo",
      "venato",
      "michelangelo",
      "bianco-lasa",
      "bianco-assoluto",
      "noir-desir",
      "nero-greco",
      "sahara-noir",
      "cristallo-gold",
    ],
  },
  {
    slug: "metal",
    nameKey: "metal",
    descriptionKey: "metal",
    image: "/images/products/noir-desir.webp",
    productSlugs: [],
  },
  {
    slug: "solid-color",
    nameKey: "solidColor",
    descriptionKey: "solidColor",
    image: "/images/products/bianco-assoluto.webp",
    productSlugs: ["sabbia", "bianco-assoluto", "noir-desir", "nero-a-spacco"],
  },
  {
    slug: "stone",
    nameKey: "stone",
    descriptionKey: "stone",
    image: "/images/products/pietra-di-savoia-antracite.webp",
    productSlugs: [
      "pietra-di-savoia-grigia",
      "pietra-di-savoia-antracite",
      "pietra-grey",
      "bianco-a-spacco",
    ],
  },
  {
    slug: "texture",
    nameKey: "texture",
    descriptionKey: "texture",
    image: "/images/products/nero-a-spacco.webp",
    productSlugs: ["nero-a-spacco", "bianco-a-spacco", "diamind-cream"],
  },
  {
    slug: "wood",
    nameKey: "wood",
    descriptionKey: "wood",
    image: "/images/products/diamind-cream.webp",
    productSlugs: [],
  },
];

export function getEffect(slug: string) {
  return effects.find((e) => e.slug === slug);
}

export function getEffectProducts(effect: Effect) {
  return effect.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}
