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
  brand?: string;
  material?: string;
  thickness?: string;
  dimensions?: string;
  country?: string;
  certifications?: string;
};

export const products: Product[] = [
  { slug: "sabbia", nameKey: "sabbia", descriptionKey: "sabbia", image: "https://www.laminam.com/wp-content/uploads/2023/08/Sabbia-LegnoVenezia-S-Textured-F1-Laminam.jpg", finish: "matt", mitredEdge: false, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "statuarietto", nameKey: "statuarietto", descriptionKey: "statuarietto", image: "https://www.laminam.com/wp-content/uploads/2023/08/Statuarietto-iNaturali-XL-Natural-F1Laminam.jpg", finish: "polished", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "noir-desir", nameKey: "noirDesir", descriptionKey: "noirDesir", image: "https://www.laminam.com/wp-content/uploads/2023/08/NoirDesir-iNaturali-S-Natural-F1-Laminam.jpg", finish: "polishedMatt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "nero-greco", nameKey: "neroGreco", descriptionKey: "neroGreco", image: "https://www.laminam.com/wp-content/uploads/2023/08/NeroGreco-iNaturali-S-Natural-F1-Laminam.jpg", finish: "polishedMatt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "altissimo", nameKey: "altissimo", descriptionKey: "altissimo", image: "https://www.laminam.com/wp-content/uploads/2023/08/StatuarioAltissimo-iNaturali-S-Natural-F1Laminam.jpg", finish: "polishedSoft", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "sahara-noir", nameKey: "saharaNoir", descriptionKey: "saharaNoir", image: "https://www.laminam.com/wp-content/uploads/2023/08/SaharaNoirExtra-iNaturali-L-BushHammered-F1-Laminam.jpg", finish: "polishedMatt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "venato", nameKey: "venato", descriptionKey: "venato", image: "https://www.laminam.com/wp-content/uploads/2023/08/BiancoStatuarioVenato-BookMatch-iNaturali-XL-Natural-FALaminam-1.jpg", finish: "polishedSoft", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "nero-a-spacco", nameKey: "neroaSpacco", descriptionKey: "neroaSpacco", image: "https://www.laminam.com/wp-content/uploads/2023/08/ArdesiaNero-iNaturali-L-Chiselled-F1-Laminam.jpg", finish: "matt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "bianco-a-spacco", nameKey: "biancoaSpacco", descriptionKey: "biancoaSpacco", image: "https://www.laminam.com/wp-content/uploads/2023/08/ArdesiaBianco-iNaturali-L-Chiselled-F1-Laminam-1.jpg", finish: "matt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "pietra-di-savoia-grigia", nameKey: "grigia", descriptionKey: "grigia", image: "https://www.laminam.com/wp-content/uploads/2023/08/PietradiSavoiaGrigia-iNaturali-S-BushHammered-F1-Laminam.jpg", finish: "matt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "pietra-di-savoia-antracite", nameKey: "antracite", descriptionKey: "antracite", image: "https://www.laminam.com/wp-content/uploads/2023/08/PietradiSavoiaAntracite-iNaturali-S-BushHammered-F1-Laminam-1.jpg", finish: "matt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "michelangelo", nameKey: "michelangelo", descriptionKey: "michelangelo", image: "https://www.laminam.com/wp-content/uploads/2023/08/CalacattaMichelangelo-iNaturali-XL-Polished-F1Laminam.jpg", finish: "polished", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "pietra-grey", nameKey: "grey", descriptionKey: "grey", image: "https://www.laminam.com/wp-content/uploads/2023/08/PietraGrey-iNaturali-S-Natural-F1-Laminam.jpg", finish: "polishedMatt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "bianco-lasa", nameKey: "biancoLasa", descriptionKey: "biancoLasa", image: "https://www.laminam.com/wp-content/uploads/2023/08/BiancoLasa-iNaturali-S-Natural-F6Laminam-1.jpg", finish: "polished", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "bianco-assoluto", nameKey: "assoluto", descriptionKey: "assoluto", image: "https://www.laminam.com/wp-content/uploads/2023/08/BiancoAssoluto-Collection-S-Natural-F1-Laminam.jpg", finish: "polished", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "diamind-cream", nameKey: "diamind", descriptionKey: "diamind", image: "https://www.laminam.com/wp-content/uploads/2023/08/DiamondCream-iNaturali-S-Natural-F1-Laminam-1.jpg", finish: "matt", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
  { slug: "cristallo-gold", nameKey: "gold", descriptionKey: "gold", image: "https://www.laminam.com/wp-content/uploads/2023/08/CristalloGold-BookMatch-Diamond-XL-PolishedStarlit-FB-Laminam.jpg", finish: "soft", mitredEdge: true, material: "laminam", thickness: "12 MM", dimensions: "1620 × 3240 MM", country: "Italy", certifications: "NSF (food safety)" },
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
