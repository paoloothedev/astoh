import Link from "next/link";
import { loc, makeTx } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { Arrow, PageHero, v } from "../ui";

export default function InfoPageView({ lang, c, slug }: { lang: Lang; c: Content; slug: string }) {
  const tx = makeTx(lang, c.texts);
  const p = c.pages.find((x) => x.id === slug)!;
  const ar = lang === "ar";
  const paras = loc(lang, p, "body").split(/\n{2,}/).filter(Boolean);
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={loc(lang, p, "title")} title={loc(lang, p, "title")} sub={loc(lang, p, "intro")} />
      <section className="sec">
        <div className="wrap">
          <div style={{ maxWidth: 760 }}>
            {paras.map((t, i) => <p className="lead rv" style={{ marginBottom: 24, ...v("i", Math.min(i, 3)) }} key={i}>{t}</p>)}
            <div className="row rv" style={{ marginTop: 40 }}>
              <Link className="btn btn-p" href={`/${lang}/contact`}><span>{ar ? "تواصل معنا" : "Contact us"}</span><Arrow /></Link>
              <Link className="btn btn-g" href={`/${lang}/products`}><span>{ar ? "تصفح المنتجات" : "Browse products"}</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
