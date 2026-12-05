import type { CSSProperties } from "react";
import { T, type Lang } from "./texts";
import type { TextOverrides } from "./types";

export const LOCALES: Lang[] = ["en", "ar"];
export const isLang = (s: string): s is Lang => s === "en" || s === "ar";
export const pad = (n: number) => (n < 10 ? "0" : "") + n;

export function makeTx(lang: Lang, overrides?: TextOverrides) {
  const o = overrides?.[lang] ?? {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (k: string): any => (o[k] !== undefined && o[k] !== "" ? o[k] : (T[lang][k] ?? ""));
}
export type Tx = ReturnType<typeof makeTx>;

/** localized field: prefers `<key>Ar` in Arabic, falls back to English */
export const loc = (lang: Lang, o: Record<string, unknown>, k: string): string =>
  String((lang === "ar" ? (o[k + "Ar"] || o[k]) : o[k]) ?? "");

export const THEMES = {
  light: { bg: "#FFFFFF", sf: "#F4F1EB", tx: "#090A0A", mu: "#565A5C", line: "#E4E0D7", line2: "#C8C5BD", ac: "#565A5C", trav: "#B29A82", vein: "rgba(9,10,10,0.05)", vein2: "rgba(86,90,92,0.16)", fbg: "#090A0A", ftx: "#F4F1EB", fmu: "#C8C5BD" },
  dark: { bg: "#090A0A", sf: "#121313", tx: "#F4F1EB", mu: "#C8C5BD", line: "#222425", line2: "#565A5C", ac: "#B29A82", trav: "#B29A82", vein: "rgba(244,241,235,0.06)", vein2: "rgba(244,241,235,0.08)", fbg: "#121313", ftx: "#F4F1EB", fmu: "#C8C5BD" },
} as const;
export type Theme = keyof typeof THEMES;

export function rootStyle(lang: Lang, theme: Theme): CSSProperties {
  const t = THEMES[theme], ar = lang === "ar";
  const f = ar
    ? { fb: 'var(--f-ar),"Alexandria","DejaVu Sans",sans-serif', ls: "0", ls2: "0", ls4: "0" }
    : { fb: '"DejaVu Sans",Verdana,"Segoe UI",sans-serif', ls: "-0.01em", ls2: "0.12em", ls4: "0.04em" };
  const vars: Record<string, string> = { ...t, ...f };
  return Object.fromEntries(Object.entries(vars).map(([k, v]) => ["--" + k, v])) as CSSProperties;
}

export const FOOT = {
  en: [["Products", "Collections", "Effects", "Applications", "Sizes and Thickness", "Cleaning and Maintenance"], ["About us", "Locations", "Certifications", "Sustainability", "Work with us"], ["News", "FAQ", "Contact us", "Technical documentation"]],
  ar: [["المنتجات", "المجموعات", "التأثيرات", "التطبيقات", "المقاسات والسماكات", "التنظيف والصيانة"], ["من نحن", "المواقع", "الشهادات", "الاستدامة", "انضم إلينا"], ["الأخبار", "الأسئلة الشائعة", "تواصل معنا", "الوثائق الفنية"]],
} as const;

// Menu/footer link targets (path after /<lang>), same order as FOOT. Info pages are editable from the dashboard.
export const FOOT_LINKS: string[][] = [
  ["/products", "/info/collections", "/info/effects", "/info/applications", "/info/sizes-and-thickness", "/info/cleaning-and-maintenance"],
  ["/about", "/info/locations", "/info/certifications", "/info/sustainability", "/info/work-with-us"],
  ["/news", "/info/faq", "/contact", "/info/technical-documentation"],
];

export type Route = "home" | "products" | "projects" | "about" | "contact";
export const hrefOf = (lang: Lang, r: Route) => (r === "home" ? `/${lang}` : `/${lang}/${r}`);
