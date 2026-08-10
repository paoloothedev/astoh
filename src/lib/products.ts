export type ProductFinish =
  | "matt"
  | "polished"
  | "soft"
  | "polishedMatt"
  | "polishedSoft";

export type ProductCategory = "countertops" | "vanities";

export type Product = {
  slug: string;
  nameKey: string;
  descriptionKey: string;
  image: string;
  finish: ProductFinish;
  mitredEdge: boolean;
};

export const products: Product[] = [
  { slug: "sabbia", nameKey: "sabbia", descriptionKey: "sabbia", image: "/images/products/sabbia.webp", finish: "matt", mitredEdge: false },
  { slug: "statuarietto", nameKey: "statuarietto", descriptionKey: "statuarietto", image: "/images/products/statuarietto.webp", finish: "polished", mitredEdge: true },
  { slug: "noir-desir", nameKey: "noirDesir", descriptionKey: "noirDesir", image: "/images/products/noir-desir.webp", finish: "polishedMatt", mitredEdge: true },
  { slug: "nero-greco", nameKey: "neroGreco", descriptionKey: "neroGreco", image: "/images/products/nero-greco.webp", finish: "polishedMatt", mitredEdge: true },
  { slug: "altissimo", nameKey: "altissimo", descriptionKey: "altissimo", image: "/images/products/altissimo.webp", finish: "polishedSoft", mitredEdge: true },
  { slug: "sahara-noir", nameKey: "saharaNoir", descriptionKey: "saharaNoir", image: "/images/products/sahara-noir.webp", finish: "polishedMatt", mitredEdge: true },
  { slug: "venato", nameKey: "venato", descriptionKey: "venato", image: "/images/products/venato.webp", finish: "polishedSoft", mitredEdge: true },
  { slug: "nero-a-spacco", nameKey: "neroaSpacco", descriptionKey: "neroaSpacco", image: "/images/products/nero-a-spacco.webp", finish: "matt", mitredEdge: true },
  { slug: "bianco-a-spacco", nameKey: "biancoaSpacco", descriptionKey: "biancoaSpacco", image: "/images/products/bianco-a-spacco.webp", finish: "matt", mitredEdge: true },
  { slug: "pietra-di-savoia-grigia", nameKey: "grigia", descriptionKey: "grigia", image: "/images/products/pietra-di-savoia-grigia.webp", finish: "matt", mitredEdge: true },
  { slug: "pietra-di-savoia-antracite", nameKey: "antracite", descriptionKey: "antracite", image: "/images/products/pietra-di-savoia-antracite.webp", finish: "matt", mitredEdge: true },
  { slug: "michelangelo", nameKey: "michelangelo", descriptionKey: "michelangelo", image: "/images/products/michelangelo.webp", finish: "polishedSoft", mitredEdge: true },
  { slug: "pietra-grey", nameKey: "grey", descriptionKey: "grey", image: "/images/products/pietra-grey.webp", finish: "polishedMatt", mitredEdge: true },
  { slug: "bianco-lasa", nameKey: "biancoLasa", descriptionKey: "biancoLasa", image: "/images/products/bianco-lasa.webp", finish: "polished", mitredEdge: true },
  { slug: "bianco-assoluto", nameKey: "assoluto", descriptionKey: "assoluto", image: "/images/products/bianco-assoluto.webp", finish: "polished", mitredEdge: true },
  { slug: "diamind-cream", nameKey: "diamind", descriptionKey: "diamind", image: "/images/products/diamind-cream.webp", finish: "matt", mitredEdge: true },
  { slug: "cristallo-gold", nameKey: "gold", descriptionKey: "gold", image: "/images/products/cristallo-gold.webp", finish: "soft", mitredEdge: true },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, count = 4) {
  const index = products.findIndex((p) => p.slug === slug);
  if (index === -1) return products.slice(0, count);
  const related = products.filter((_, i) => i !== index);
  return related.slice(index, index + count);
}

export const homeFeatureds = [
  "sabbia",
  "sahara-noir",
  "cristallo-gold",
  "pietra-grey",
  "michelangelo",
  "venato",
]
  .map((slug) => getProduct(slug))
  .filter((p): p is Product => Boolean(p));
