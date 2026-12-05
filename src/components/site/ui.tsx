import Link from "next/link";
import type { ReactNode } from "react";
import { hrefOf, type Tx } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";

export function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg className="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={flip ? "M19 12H5M11 18l-6-6 6-6" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

export function SectionHead({ n, label }: { n: string; label: string }) {
  return (
    <div className="sh rv">
      <span className="sh-n">{n}</span>
      <span className="sh-t">{label}</span>
      <span className="sh-l rv-g"></span>
    </div>
  );
}

export function PageHero({ lang, tx, crumb, title, sub, extra }: { lang: Lang; tx: Tx; crumb: string; title: string; sub: string; extra?: ReactNode }) {
  return (
    <section id="top" className="pg-hero">
      <div className="field" aria-hidden="true"></div>
      <div className="wrap">
        <p className="crumb in">
          <Link href={hrefOf(lang, "home")}>{tx("crumbHome")}</Link>
          <span>/</span>
          <span>{crumb}</span>
        </p>
        <h1 className="h1 in" style={{ ["--d" as string]: 1, marginTop: 20 }}>{title}</h1>
        <p className="lead in" style={{ ["--d" as string]: 2, marginTop: 20 }}>{sub}</p>
        {extra}
      </div>
    </section>
  );
}

/** inline style helper for the sample's --i / --d CSS variables */
export const v = (name: "i" | "d", n: number, extra: React.CSSProperties = {}) => ({ ["--" + name]: n, ...extra }) as React.CSSProperties;
