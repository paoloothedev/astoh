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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/PietraGrey-iNaturali-S-Natural-F1-Laminam.jpg",
    productSlugs: ["pietra-grey", "pietra-di-savoia-antracite", "pietra-di-savoia-grigia"],
  },
  {
    slug: "marble",
    nameKey: "marble",
    descriptionKey: "marble",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Statuarietto-iNaturali-XL-Natural-F1Laminam.jpg",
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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/NoirDesir-iNaturali-S-Natural-F1-Laminam.jpg",
    productSlugs: ["cristallo-gold", "noir-desir", "nero-greco"],
  },
  {
    slug: "solid-color",
    nameKey: "solidColor",
    descriptionKey: "solidColor",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/BiancoAssoluto-Collection-S-Natural-F1-Laminam.jpg",
    productSlugs: ["sabbia", "bianco-assoluto", "noir-desir", "nero-a-spacco"],
  },
  {
    slug: "stone",
    nameKey: "stone",
    descriptionKey: "stone",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/PietradiSavoiaAntracite-iNaturali-S-BushHammered-F1-Laminam-1.jpg",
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
    image: "https://www.laminam.com/wp-content/uploads/2023/08/ArdesiaNero-iNaturali-L-Chiselled-F1-Laminam.jpg",
    productSlugs: ["nero-a-spacco", "bianco-a-spacco", "diamind-cream"],
  },
  {
    slug: "wood",
    nameKey: "wood",
    descriptionKey: "wood",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/DiamondCream-iNaturali-S-Natural-F1-Laminam-1.jpg",
    productSlugs: ["sabbia", "diamind-cream"],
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
