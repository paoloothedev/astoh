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
    image: "https://www.laminam.com/wp-content/uploads/2023/09/Restaurant-ShefTerrace-Ukraine12.jpg",
    productSlugs: ["sabbia", "noir-desir", "venato", "michelangelo", "cristallo-gold"],
  },
  {
    slug: "flooring",
    nameKey: "flooring",
    descriptionKey: "flooring",
    image: "https://www.laminam.com/wp-content/uploads/2023/10/Flooring_Laminam.jpg",
    productSlugs: ["altissimo", "pietra-grey", "sahara-noir", "bianco-a-spacco"],
  },
  {
    slug: "wall-cladding",
    nameKey: "wallCladding",
    descriptionKey: "wallCladding",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/Rivestimenti_pareti-1024x1321.jpg",
    productSlugs: ["statuarietto", "bianco-lasa", "nero-greco", "pietra-di-savoia-grigia"],
  },
  {
    slug: "exterior-facade-cladding",
    nameKey: "exteriorFacade",
    descriptionKey: "exteriorFacade",
    image: "https://www.laminam.com/wp-content/uploads/2023/09/Facciata_Esterne-1024x1321.jpg",
    productSlugs: ["pietra-di-savoia-antracite", "pietra-grey", "diamind-cream"],
  },
  {
    slug: "furnishing-elements",
    nameKey: "furnishing",
    descriptionKey: "furnishing",
    image: "https://www.laminam.com/wp-content/uploads/2023/08/Diamond_Onice_Grigio_render-1024x1321.jpg",
    productSlugs: ["cristallo-gold", "bianco-assoluto", "nero-a-spacco"],
  },
  {
    slug: "balcony-railing-covers",
    nameKey: "balconyRailing",
    descriptionKey: "balconyRailing",
    image: "https://www.laminam.com/wp-content/uploads/2025/07/Faraone_Ninfa_Gres_00106-R-1-1024x1365.jpg",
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
