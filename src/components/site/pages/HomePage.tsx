import Link from "next/link";
import { B, IMG } from "@/lib/assets";
import { hrefOf, loc, makeTx, pad } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import Cover from "../Cover";
import SigTabs from "../SigTabs";
import { Arrow, SectionHead, v } from "../ui";

export default function HomePage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  const ar = lang === "ar";
  const imgOf = (k: keyof typeof IMG) => B(c.site.img?.[k] || IMG[k]);
  const words = String(tx("stmt")).split(" ");
  const projects = c.projects.filter((p) => p.status !== "draft").slice(0, 5);
  const products = hrefOf(lang, "products"), about = hrefOf(lang, "about"), projectsHref = hrefOf(lang, "projects");

  return (
    <>
      <Cover
        lang={lang}
        slides={c.slides}
        kicker={tx("heroKicker")}
        sub={tx("heroSub")}
        cta={tx("discoverShort")}
        spec={tx("coverSpec")}
        emptyMsg={ar ? "أضف شرائح الهيرو من لوحة التحكم." : "Add hero slides from the dashboard."}
      />

      <section id="statement" className="stmt">
        <div className="wrap">
          <h2 className="stmt-h" aria-label={tx("stmt")}>
            {words.map((w, i) => <span className="wd" style={v("i", i)} aria-hidden="true" key={i}>{w}</span>)}
          </h2>
          <p className="lead rv">{tx("stmtSub")}</p>
          <div className="rv" style={{ marginTop: 36 }}>
            <Link className="btn btn-p" href={about}><span>{tx("about")}</span><Arrow /></Link>
          </div>
        </div>
      </section>

      <section id="collections" className="sec alt">
        <div className="wrap">
          <SectionHead n="01" label={tx("colEyebrow")} />
          <div className="sh-copy">
            <h2 className="h2 rv" style={v("i", 1)}>{tx("colTitle")}</h2>
            <p className="lead rv" style={v("i", 2)}>{tx("colSub")}</p>
          </div>
          <div className="cols2">
            <div className="art">
              <div className="im chm rv-p" style={{ height: 460 }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("kitchen")} alt="" loading="lazy" /></div>
              <h3 className="art-h rv" style={v("i", 1)}>{tx("artTitle")}</h3>
              <p className="card-d rv" style={v("i", 2)}>{tx("artBody")}</p>
              <div className="rv" style={v("i", 3)}><Link className="link" href={products}><span>{tx("discover")}</span><Arrow /></Link></div>
            </div>
            <div>
              <ul className="coll-list">
                {c.collections.map((x, i) => (
                  <li className="rv" style={v("i", i)} key={x.id}>
                    <Link className="coll" href={products}>
                      <span className="coll-n">{pad(i + 1)}</span>
                      <span className="coll-t">{loc(lang, x, "name")}</span>
                      <span className="coll-c">{loc(lang, x, "count")}</span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="rv" style={{ marginTop: 28, ...v("i", 4) }}><Link className="link" href={products}><span>{tx("viewAll")}</span><Arrow /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="sec">
        <div className="wrap">
          <SectionHead n="02" label={tx("whyTitle")} />
          <div className="why">
            <div className="why-imgs">
              <div className="im chm rv-p" style={{ height: 560 }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("interior")} alt="" loading="lazy" /></div>
              <div className="fl"><div className="im chm rv-p" style={{ height: 380, ...v("i", 2) }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("kitchen")} alt="" loading="lazy" /></div></div>
            </div>
            <div className="why-copy">
              <h2 className="h2 rv">{tx("whyTitle")}</h2>
              <p className="lead rv" style={v("i", 1)}>{tx("whySub")}</p>
              <div className="stats">
                {c.stats.map((s, i) => (
                  <div key={s.id}>
                    <div className="stat-m"><span className="stat-n rv-u">{s.n}</span></div>
                    <div className="stat-l rv" style={v("i", i + 1)}>{loc(lang, s, "l")}</div>
                  </div>
                ))}
              </div>
              <div className="rv" style={v("i", 3)}><Link className="btn btn-p" href={about}><span>{tx("about")}</span><Arrow /></Link></div>
            </div>
          </div>
        </div>
      </section>

      <section id="signature" className="sec alt">
        <div className="wrap">
          <SectionHead n="03" label={tx("sigEyebrow")} />
          <div className="sh-copy" style={{ alignItems: "center", textAlign: "center" }}><h2 className="h2 rv">{tx("sigTitle")}</h2></div>
          <SigTabs lang={lang} tabs={c.tabs} cta={tx("discoverShort")} />
        </div>
      </section>

      <section id="tech" className="sec">
        <div className="wrap">
          <SectionHead n="04" label={tx("techEyebrow")} />
          <div className="two">
            <div className="stack">
              <h2 className="h2 rv">{tx("techTitle")}</h2>
              <p className="lead rv" style={v("i", 1)}>{tx("techBody")}</p>
              <div className="rv" style={v("i", 2)}><Link className="btn btn-p" href={about}><span>{tx("techCta")}</span><Arrow /></Link></div>
            </div>
            <div className="photo2">
              <div className="im chm rv-p">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("techPanel")} alt="" loading="lazy" /></div>
              <div className="im chm rv-p" style={v("i", 2)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("techCnc")} alt="" loading="lazy" /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="sec alt">
        <div className="wrap">
          <SectionHead n="05" label={tx("projEyebrow")} />
          <div className="news-head">
            <h2 className="h2 rv">{tx("projTitle")}</h2>
            <Link className="link rv" href={projectsHref}><span>{tx("projAll")}</span><Arrow /></Link>
          </div>
          <div>
            {projects.map((p, i) => (
              <Link className="proj-row rv" href={projectsHref} style={v("i", i)} key={p.id}>
                <span className="proj-n">{pad(i + 1)}</span>
                <span className="pr-t">{loc(lang, p, "name")}</span>
                <span className="pr-s">{loc(lang, p, "scope")}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="sec">
        <div className="wrap">
          <SectionHead n="06" label={tx("brandEyebrow")} />
          <div className="sh-copy">
            <h2 className="h2 rv" style={v("i", 1)}>{tx("brandTitle")}</h2>
            <p className="lead rv" style={v("i", 2)}>{tx("brandSub")}</p>
          </div>
          <div className="grid3">
            {c.brands.map((b, i) => (
              <Link className={"brand" + (b.featured ? " brand-f" : "") + " chm rv-p"} href={products} style={v("i", i)} key={b.id}>
                <svg className="mt" aria-hidden="true">
                  <defs>
                    <pattern id={"rh" + i} width="40" height="32" patternUnits="userSpaceOnUse">
                      <path d="M20 2L38 10L20 18L2 10Z M20 5.5L33 11.2L20 17L7 11.2Z M20 9L28 12.5L20 16L12 12.5Z" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <g className="mt-in"><rect x="-40" y="-32" width="140%" height="140%" fill={`url(#rh${i})`} /></g>
                </svg>
                <span className="brand-tag">{loc(lang, b, "tag")}</span>
                <span className="brand-n">{b.name}</span>
                <span className="brand-d">{loc(lang, b, "desc")}</span>
                <span className="brand-go chm chm-s"><Arrow /></span>
              </Link>
            ))}
          </div>
          <div className="rv" style={{ marginTop: 40 }}><Link className="btn btn-p" href={products}><span>{tx("brandCta")}</span><Arrow /></Link></div>
        </div>
      </section>

      <section id="news" className="sec alt">
        <div className="wrap">
          <SectionHead n="07" label={tx("newsTag")} />
          <div className="news-head">
            <h2 className="h2 rv">{tx("newsTitle")}</h2>
            <Link className="link rv" href={`/${lang}/news`}><span>{tx("newsAll")}</span><Arrow /></Link>
          </div>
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
