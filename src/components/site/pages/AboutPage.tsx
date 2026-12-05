import { B, IMG } from "@/lib/assets";
import { loc, makeTx, pad } from "@/lib/i18n";
import { D0, T, type Lang } from "@/lib/texts";
import type { Content } from "@/lib/types";
import { PageHero, SectionHead, v } from "../ui";

export default function AboutPage({ lang, c }: { lang: Lang; c: Content }) {
  const tx = makeTx(lang, c.texts);
  const t = T[lang], d = D0[lang];
  const imgOf = (k: keyof typeof IMG) => B(c.site.img?.[k] || IMG[k]);
  return (
    <>
      <PageHero lang={lang} tx={tx} crumb={tx("pAbout")} title={tx("aboutTitle")} sub={tx("aboutSub")} />

      <section className="sec">
        <div className="wrap">
          <SectionHead n="01" label={tx("aboutEyebrow")} />
          <div className="two">
            <div className="stack">
              <h2 className="h2 rv">{tx("aboutH2")}</h2>
              <p className="lead rv" style={v("i", 1)}>{tx("aboutBody")}</p>
              <div className="stats">
                {c.stats.map((s) => (
                  <div key={s.id}><div className="stat-m"><span className="stat-n rv-u">{s.n}</span></div><div className="stat-l">{loc(lang, s, "l")}</div></div>
                ))}
              </div>
            </div>
            <div className="im chm rv-p" style={{ height: 520 }}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("interior")} alt="" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <SectionHead n="02" label={tx("visionEyebrow")} />
          <div className="sh-copy">
            <h2 className="h2 rv">{tx("visionTitle")}</h2>
            <p className="lead rv" style={v("i", 1)}>{tx("visionBody")}</p>
          </div>
          <div className="two" style={{ marginTop: 24 }}>
            <div className="photo2">
              <div className="im chm rv-p">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("techPanel")} alt="" loading="lazy" /></div>
              <div className="im chm rv-p" style={v("i", 2)}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={imgOf("techCnc")} alt="" loading="lazy" /></div>
            </div>
            <div className="stack">
              <h3 className="art-h rv">{tx("techTitle")}</h3>
              <p className="card-d rv" style={v("i", 1)}>{tx("techBody")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead n="03" label={tx("advEyebrow")} />
          <div className="sh-copy">
            <h2 className="h2 rv">{tx("advTitle")}</h2>
            <p className="lead rv" style={v("i", 1)}>{tx("advSub")}</p>
          </div>
          <div className="grid3">
            {(d.advs as string[][]).map((a, i) => (
              <div className="adv chm rv-p" style={v("i", i % 3)} key={i}><span className="nm">{pad(i + 1)}</span><h3>{a[0]}</h3><p>{a[1]}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <SectionHead n="04" label={tx("svcEyebrow")} />
          <div className="cols2">
            <div className="stack">
              <h2 className="h2 rv">{tx("svcTitle")}</h2>
              <p className="lead rv" style={v("i", 1)}>{tx("svcSub")}</p>
            </div>
            <div>
              {(d.svcs as string[]).map((s, i) => (
                <div className="svc rv" style={v("i", i % 4)} key={s}><span><small>{pad(i + 1)}</small>{s}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cert" className="sec">
        <div className="wrap">
          <SectionHead n="05" label={tx("certEyebrow")} />
          <div className="cert chm rv-p">
            <div className="field" aria-hidden="true"></div>
            <div style={{ position: "relative" }}>
              <p className="eyebrow" style={{ color: "#B29A82" }}><span className="eb-line"></span><span>{tx("certKicker")}</span></p>
              <h3 style={{ marginTop: 18 }}>{tx("certTitle")}</h3>
              <p style={{ marginTop: 14, opacity: 0.85, fontSize: 15 }}>{tx("certScope")}</p>
            </div>
            <dl style={{ position: "relative" }}>
              {(t.certRows as { k: string; v: string }[]).map((r) => (
                <div key={r.k} style={{ display: "contents" }}><dt>{r.k}</dt><dd className="ltr">{r.v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
