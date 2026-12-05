import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { BASE } from "@/lib/site";

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const paths = ["", "/products", "/projects", "/about", "/contact", "/news", ...c.news.map((n) => `/news/${n.id}`), ...c.pages.map((p) => `/info/${p.id}`)];
  const now = new Date();
  return paths.flatMap((p) =>
    ["en", "ar"].map((l) => ({
      url: `${BASE}/${l}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7,
      alternates: { languages: { en: `${BASE}/en${p}`, ar: `${BASE}/ar${p}` } },
    })),
  );
}
