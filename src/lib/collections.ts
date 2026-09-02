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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Statuarietto-iNaturali-XL-Natural-F1Laminam.jpg",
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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/NoirDesir-iNaturali-S-Natural-F1-Laminam.jpg",
    productSlugs: ["noir-desir", "nero-greco", "sahara-noir", "nero-a-spacco"],
  },
  {
    slug: "pietre",
    nameKey: "pietre",
    descriptionKey: "pietre",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/PietraGrey-iNaturali-S-Natural-F1-Laminam.jpg",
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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/DiamondCream-iNaturali-S-Natural-F1-Laminam-1.jpg",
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
