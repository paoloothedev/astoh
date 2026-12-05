"use client";

import { useEffect, useMemo, useState } from "react";
import { B, SLAB_AREA } from "@/lib/assets";
import { makeTx } from "@/lib/i18n";
import { T, type Lang } from "@/lib/texts";
import type { Product, SiteCfg, TextOverrides } from "@/lib/types";
import { Arrow } from "../ui";

const FINS = ["all", "Polished", "Matt", "Soft"] as const;
const TONES = ["all", "light", "warm", "grey", "dark"] as const;
const FEAT_PATHS = [
  "M12 7c-2-2-6-1-6 3 0 4 3 8 6 8s6-4 6-8c0-4-4-5-6-3zM12 7c0-2 1-3 3-3",
  "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 9v6M9 12h6",
  "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  "M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z",
  "M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
  "M4 20L20 4M8 20l12-12M4 16L16 4",
];

export default function ProductsView({ lang, products, site, texts }: { lang: Lang; products: Product[]; site: SiteCfg; texts: TextOverrides }) {
  const ar = lang === "ar";
  const tx = makeTx(lang, texts);
  const t = T[lang];
  const [fin, setFin] = useState<string>("all");
  const [tone, setTone] = useState<string>("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);

  const finL = (f: string) => ({ en: { Polished: "Polished", Matt: "Matt", Soft: "Soft" }, ar: { Polished: "لامع", Matt: "مطفي", Soft: "ناعم" } }[lang] as Record<string, string>)[f] || f;
  const toneL = (x: string) => ({ en: { light: "Light", warm: "Warm", grey: "Grey", dark: "Dark" }, ar: { light: "فاتح", warm: "دافئ", grey: "رمادي", dark: "داكن" } }[lang] as Record<string, string>)[x] || x;
  const hasPrice = (p: Product) => site.showPrices !== false && Number(p.price) > 0;
  const priceLabel = (p: Product) => {
    if (!hasPrice(p)) return tx("reqQuote");
    const cur = site.currency || "SAR";
    const price = Number(p.price);
    if (site.priceUnit === "slab") return (ar ? "من " : "From ") + cur + " " + Math.round(price * SLAB_AREA).toLocaleString("en-US") + (ar ? " / اللوح" : " / slab");
    return (ar ? "من " : "From ") + cur + " " + price.toLocaleString("en-US") + (ar ? " / م²" : " / m²");
  };
  const atlasPos = (i: number) => ({ backgroundPosition: `${((i % 6) / 5) * 100}% ${(Math.floor(i / 6) / 4) * 100}%` });
  const prodImg = (p: Product) =>
    p.img ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={B(p.img)} alt="" style={{ position: "absolute", inset: 0 }} />
    ) : (
      <span className="atl" style={atlasPos(p.atlas ?? 0)}></span>
    );

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => p.status !== "draft" && (fin === "all" || p.finish === fin) && (tone === "all" || p.tone === tone) && (!s || String(p.name).toLowerCase().includes(s)));
  }, [products, fin, tone, q]);

  const selected = sel ? products.find((p) => p.id === sel) : null;
  const step = (d: number) => {
    const i = list.findIndex((x) => x.id === sel);
    if (i >= 0 && list.length) setSel(list[(i + d + list.length) % list.length].id);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const chip = (k: string, cur: string, set: (v: string) => void, label: string) => (
    <button key={k} className={"chip" + (cur === k ? " on" : "")} onClick={() => set(k)} aria-pressed={cur === k}>{label}</button>
  );
  const n = list.length;

  return (
    <>
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="filters">
            <div className="fl-row"><span className="fl-lab">{tx("fFinish")}</span>{FINS.map((k) => chip(k, fin, setFin, k === "all" ? tx("all") : finL(k)))}</div>
            <div className="fl-row"><span className="fl-lab">{tx("fTone")}</span>{TONES.map((k) => chip(k, tone, setTone, k === "all" ? tx("all") : toneL(k)))}</div>
            <div className="fl-row">
              <label className="fl-lab" htmlFor="srch">{tx("fSearch")}</label>
              <input id="srch" className="srch" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("fSearchPh")} />
              <span className="count">{ar ? n + " سطح" : n + (n === 1 ? " surface" : " surfaces")}</span>
            </div>
          </div>
          <div id="pgrid">
            {!list.length ? (
              <div className="empty"><p className="art-h">{tx("noRes")}</p><p style={{ marginTop: 8 }}>{tx("noResSub")}</p></div>
            ) : (
              <div className="pgrid">
                {list.map((p, k) => (
                  <button className="pcard" onClick={() => setSel(p.id)} style={{ ["--i" as string]: Math.min(k, 14), animationName: "popA" }} aria-label={`${p.name}, ${finL(p.finish)}`} key={p.id}>
                    <span className="im chm"><span className="badge">{finL(p.finish)}</span>{prodImg(p)}</span>
                    <span className="pcard-b">
                      <span>
                        <span className="pcard-n ltr">{p.name}</span><br />
                        <span className="pcard-m">{finL(p.finish)} · {ar ? "12 مم" : "12 mm"}{hasPrice(p) ? " · " + priceLabel(p) : ""}</span>
                      </span>
                      <Arrow />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {selected && (
        <div className="ov" onClick={() => setSel(null)}>
          <div className="dlg chm" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn chm chm-s dlg-x" onClick={() => setSel(null)} aria-label={t.close}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <div className="dlg-g">
              <div className="im">{prodImg(selected)}</div>
              <div className="dlg-c">
                <p className="eyebrow"><span className="eb-line"></span><span>{t.dlgKicker}</span></p>
                <h2 className="dlg-n ltr">{selected.name}</h2>
                <table className="tbl"><tbody>
                  {([[t.k.thick, ar ? "12 مم" : "12 mm"], [t.k.size, "1620 × 3240 mm"], [t.k.finish, finL(selected.finish) + " · " + toneL(selected.tone)], [t.k.origin, t.v.origin], [t.k.cert, t.v.cert], ...(hasPrice(selected) ? [[ar ? "السعر" : "Price", priceLabel(selected)]] : [])] as string[][]).map((r) => (
                    <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>
                  ))}
                </tbody></table>
                <div className="feat">
                  {(t.feats as string[]).map((f, i) => (
                    <div key={f}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={FEAT_PATHS[i]} /></svg>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <div className="row">
                  <a className="btn btn-p" target="_blank" rel="noopener" href={`https://wa.me/${site.whatsapp || ""}?text=${encodeURIComponent(`Hello ASTOH, I would like a quote for Laminam ${selected.name} (${selected.finish}, 12 mm, 1620 x 3240 mm).`)}`}><span>{t.reqQuote}</span><Arrow /></a>
                  <div className="dlg-nav">
                    <button className="icon-btn chm chm-s" onClick={() => step(-1)} aria-label={t.prev}><Arrow flip /></button>
                    <button className="icon-btn chm chm-s" onClick={() => step(1)} aria-label={t.next}><Arrow /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
