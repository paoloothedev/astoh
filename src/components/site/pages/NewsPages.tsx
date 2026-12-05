import Link from "next/link";
import { B } from "@/lib/assets";
import { loc, makeTx } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { Arrow, PageHero, v } from "../ui";

export function NewsIndexPage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={tx("newsTag")} title={tx("newsTitle")} sub={lang === "ar" ? "آخر أخبار ومستجدات أسطح." : "The latest news and updates from ASTOH."} />
      <section className="sec">
        <div className="wrap">
          <div className="news">
            {c.news.map((n, i) => (
              <Link className="news-i rv" href={`/${lang}/news/${n.id}`} style={v("i", i)} key={n.id}>
                <div className="news-m"><span>{tx("newsTag")}</span><span>{loc(lang, n, "date")}</span></div>
                <h3 className="news-t">{loc(lang, n, "title")}</h3>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsDetailPage({ lang, c, id }: { lang: Lang; c: Content; id: string }) {
  const tx = makeTx(lang, c.texts);
  const n = c.news.find((x) => x.id === id)!;
  const ar = lang === "ar";
  const paras = loc(lang, n, "body").split(/\n{2,}/).filter(Boolean);
  const others = c.news.filter((x) => x.id !== id).slice(0, 3);
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={tx("newsTag")} title={loc(lang, n, "title")} sub={loc(lang, n, "date")} />
      <section className="sec">
        <div className="wrap">
          {n.img && <div className="im chm rv-p" style={{ height: 460, marginBottom: 48 }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={B(n.img)} alt={loc(lang, n, "title")} /></div>}
          <div style={{ maxWidth: 760 }}>
            {paras.map((p, i) => <p className="lead rv" style={{ marginBottom: 24, ...v("i", Math.min(i, 3)) }} key={i}>{p}</p>)}
            <div className="row" style={{ marginTop: 40 }}>
              <Link className="btn btn-g" href={`/${lang}/news`}><span>{ar ? "كل الأخبار" : "All news"}</span></Link>
              <Link className="btn btn-p" href={`/${lang}/contact`}><span>{ar ? "تواصل معنا" : "Contact us"}</span><Arrow /></Link>
            </div>
          </div>
          {others.length > 0 && (
            <div className="news" style={{ marginTop: 72 }}>
              {others.map((o, i) => (
                <Link className="news-i rv" href={`/${lang}/news/${o.id}`} style={v("i", i)} key={o.id}>
                  <div className="news-m"><span>{tx("newsTag")}</span><span>{loc(lang, o, "date")}</span></div>
                  <h3 className="news-t">{loc(lang, o, "title")}</h3>
                  <Arrow />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
