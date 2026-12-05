import { loc } from "./i18n";
import type { Content } from "./types";
import type { Lang } from "./texts";

export const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://astoh.sa";

export const jsonLd = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

export function orgLd(c: Content) {
  const s = c.site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"], "@id": `${BASE}/#org`, name: "ASTOH", url: BASE,
        logo: `${BASE}/logo.png`, description: "Premium stone surfaces, countertops, vanities and slabs crafted in Saudi Arabia. Exclusive Saudi distributor of Laminam.",
        telephone: s.phone, email: s.emailSales || s.emailGeneral, areaServed: "SA",
        address: { "@type": "PostalAddress", addressCountry: "SA", streetAddress: s.headEn },
        sameAs: [s.facebook, s.instagram, s.tiktok].filter(Boolean),
      },
      { "@type": "WebSite", "@id": `${BASE}/#site`, url: BASE, name: "ASTOH", inLanguage: ["en", "ar"], publisher: { "@id": `${BASE}/#org` } },
    ],
  };
}

export function productsLd(lang: Lang, c: Content) {
  const cur = c.site.currency || "SAR";
  return {
    "@context": "https://schema.org", "@type": "ItemList",
    itemListElement: c.products.map((p, i) => ({
      "@type": "ListItem", position: i + 1,
      item: {
        "@type": "Product", name: p.name, description: `${p.name} - ${p.finish} ${p.tone}`, brand: { "@type": "Brand", name: "Laminam" },
        url: `${BASE}/${lang}/products`,
        ...(c.site.showPrices && p.price ? { offers: { "@type": "Offer", price: p.price, priceCurrency: cur, availability: "https://schema.org/InStock" } } : {}),
      },
    })),
  };
}

export function articleLd(lang: Lang, n: Content["news"][number]) {
  return {
    "@context": "https://schema.org", "@type": "NewsArticle", headline: loc(lang, n, "title"), datePublished: loc(lang, n, "date") || undefined,
    inLanguage: lang, mainEntityOfPage: `${BASE}/${lang}/news/${n.id}`, publisher: { "@id": `${BASE}/#org` },
  };
}

/** Public, agent-friendly plain-markdown rendering of the whole site. */
export function toMarkdown(c: Content, full: boolean): string {
  const L: Lang[] = ["en", "ar"];
  const out: string[] = ["# ASTOH", "", "> Premium stone surfaces (countertops, vanities, slabs) crafted in Saudi Arabia. Exclusive Saudi distributor of Laminam. Bilingual EN/AR.", "",
    `Machine-readable API: ${BASE}/api/v1/products (also projects, news, pages, brands, collections) - spec: ${BASE}/api/openapi.json`, "",
    `Contact: ${c.site.phone ?? ""} | ${c.site.emailSales ?? ""} | WhatsApp ${c.site.whatsapp ?? ""}`, ""];
  out.push("## Products");
  for (const p of c.products) out.push(`- ${p.name} (${p.finish}, ${p.tone})${c.site.showPrices && p.price ? ` - ${p.price} ${c.site.currency || "SAR"}` : ""}`);
  out.push("", "## Projects");
  for (const p of c.projects) out.push(`- ${p.name}${p.scope ? ` - ${p.scope}` : ""}`);
  out.push("", "## News");
  for (const l of L) for (const n of c.news) out.push(`- [${loc(l, n, "title")}](${BASE}/${l}/news/${n.id})${full ? `\n  ${loc(l, n, "body").replace(/\n+/g, " ")}` : ""}`);
  out.push("", "## Information pages");
  for (const l of L) for (const p of c.pages) out.push(`- [${loc(l, p, "title")}](${BASE}/${l}/info/${p.id})${full ? `\n  ${loc(l, p, "intro")} ${loc(l, p, "body").replace(/\n+/g, " ")}` : ""}`);
  return out.join("\n") + "\n";
}
