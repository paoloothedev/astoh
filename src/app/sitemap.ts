import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://astoh.sa";
  const pages = ["", "/products", "/projects", "/about", "/contact", "/news"];
  return pages.flatMap((p) =>
    ["en", "ar"].map((l) => ({
      url: `${base}/${l}${p}`,
      changeFrequency: "weekly" as const,
      alternates: { languages: { en: `${base}/en${p}`, ar: `${base}/ar${p}` } },
    })),
  );
}
