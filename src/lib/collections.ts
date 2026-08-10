import { products, type Product } from "./products";

export type Collection = {
  slug: string;
  nameKey: string;
  descriptionKey: string;
  image: string;
  productSlugs: string[];
};

export const collections: Collection[] = [
  {
    slug: "marmi",
    nameKey: "marmi",
    descriptionKey: "marmi",
    image: "/images/products/statuarietto.webp",
    productSlugs: [
      "statuarietto",
      "altissimo",
      "venato",
      "michelangelo",
      "bianco-lasa",
      "bianco-assoluto",
    ],
  },
  {
    slug: "neri",
    nameKey: "neri",
    descriptionKey: "neri",
    image: "/images/products/noir-desir.webp",
    productSlugs: ["noir-desir", "nero-greco", "sahara-noir", "nero-a-spacco"],
  },
  {
    slug: "pietre",
    nameKey: "pietre",
    descriptionKey: "pietre",
    image: "/images/products/pietra-grey.webp",
    productSlugs: [
      "pietra-di-savoia-grigia",
      "pietra-di-savoia-antracite",
      "pietra-grey",
      "bianco-a-spacco",
    ],
  },
  {
    slug: "calce",
    nameKey: "calce",
    descriptionKey: "calce",
    image: "/images/products/diamind-cream.webp",
    productSlugs: ["sabbia", "diamind-cream", "cristallo-gold"],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getCollectionProducts(collection: Collection) {
  return collection.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
}

export function getNextCollection(slug: string) {
  const index = collections.findIndex((c) => c.slug === slug);
  if (index === -1) return collections[0];
  return collections[(index + 1) % collections.length];
}
