import type { Lang } from "./texts";
export type { Lang };

export type Doc = { id: string; order?: number; [k: string]: unknown };
export type Product = Doc & { name: string; finish: string; tone: string; price?: number | null; status?: string; img?: string; atlas?: number };
export type Slide = Doc & { slab: string; label?: string; labelAr?: string; swatch: string; bd: string };
export type Collection = Doc & { name: string; nameAr?: string; count?: string; countAr?: string };
export type Stat = Doc & { n: string; l: string; lAr?: string };
export type Tab = Doc & { title: string; titleAr?: string; desc?: string; descAr?: string; bd: string };
export type Project = Doc & { name: string; nameAr?: string; scope?: string; scopeAr?: string; contractor?: string; status?: string };
export type Brand = Doc & { name: string; tag?: string; tagAr?: string; desc?: string; descAr?: string; featured?: boolean };
export type News = Doc & { title: string; titleAr?: string; date?: string; dateAr?: string; body?: string; bodyAr?: string; img?: string };
export type InfoPage = Doc & { title: string; titleAr?: string; intro?: string; introAr?: string; body?: string; bodyAr?: string };

export type SiteCfg = {
  whatsapp?: string; phone?: string; emailSales?: string; emailGeneral?: string; web?: string; crn?: string;
  hoursEn?: string; hoursAr?: string; hours2En?: string; hours2Ar?: string;
  headEn?: string; headAr?: string; factoriesEn?: string; factoriesAr?: string; showroomsEn?: string; showroomsAr?: string;
  facebook?: string; instagram?: string; tiktok?: string;
  showPrices?: boolean; priceUnit?: "m2" | "slab"; currency?: string;
  img?: Record<string, string>;
  [k: string]: unknown;
};
export type TextOverrides = { en: Record<string, string>; ar: Record<string, string> };

export type Content = {
  products: Product[]; projects: Project[]; slides: Slide[]; news: News[];
  brands: Brand[]; collections: Collection[]; stats: Stat[]; tabs: Tab[]; pages: InfoPage[];
  site: SiteCfg; texts: TextOverrides;
};

export const COLLS = ["products", "projects", "slides", "news", "brands", "collections", "stats", "tabs", "pages"] as const;
export type CollName = (typeof COLLS)[number];

export const emptyContent = (): Content => ({
  products: [], projects: [], slides: [], news: [], brands: [], collections: [], stats: [], tabs: [], pages: [],
  site: {}, texts: { en: {}, ar: {} },
});

/** rows from content_docs -> Content */
/** hideDemo: per collection, drop items flagged _demo once any real (unflagged) item exists. */
export function buildContent(rows: { collection: string; id: string; data: Record<string, unknown> }[], hideDemo = false): Content {
  const c = emptyContent();
  for (const r of rows) {
    if (r.collection === "cfg") {
      if (r.id === "site") c.site = r.data as SiteCfg;
      else if (r.id === "texts") c.texts = { en: {}, ar: {}, ...(r.data as Partial<TextOverrides>) } as TextOverrides;
    } else if ((COLLS as readonly string[]).includes(r.collection)) {
      (c[r.collection as CollName] as Doc[]).push({ id: r.id, ...r.data } as Doc);
    }
  }
  if (hideDemo) for (const k of COLLS) { const l = c[k] as Doc[]; if (l.some((d) => !d._demo)) (c[k] as Doc[]) = l.filter((d) => !d._demo); }
  for (const k of COLLS) (c[k] as Doc[]).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  return c;
}
