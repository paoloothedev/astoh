"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import UsersPanel from "./UsersPanel";
import { useRef, useState } from "react";
import { B, IMG, SLAB_AREA } from "@/lib/assets";
import { loc } from "@/lib/i18n";
import { T, type Lang } from "@/lib/texts";
import type { Doc, Product } from "@/lib/types";
import { Arrow } from "../site/ui";
import { GROUPS, SCH, keyLabel, type FieldDef } from "./strings";
import type { AdminData } from "./useAdminData";

export type EditState = { c: string; id: string | null; data: Record<string, any> } | null;
export type Ctx = {
  lang: Lang; t: any; data: AdminData;
  op: (fn: () => Promise<unknown>, ok?: string) => Promise<boolean>;
  toast: (m: string, bad?: boolean) => void;
  edit: EditState; setEdit: (e: EditState) => void;
  sec: string; setSec: (s: string) => void;
};

export const Ico = ({ d, s = 18 }: { d: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const PEN = "M4 20h4L19 9l-4-4L4 16zM14 6l4 4";

function Header({ ctx, sec }: { ctx: Ctx; sec: string }) {
  const { t, setEdit } = ctx;
  return (
    <div className="adm-top">
      <div><h1 className="adm-h1">{t.nav[sec]}</h1><p className="adm-sub">{t.sub[sec] || ""}</p></div>
      <div className="adm-act">
        {sec in SCH && <button className="btn btn-p" onClick={() => setEdit({ c: sec, id: null, data: JSON.parse(JSON.stringify(SCH[sec].blank)) })}><span>{t.add}</span></button>}
      </div>
    </div>
  );
}

const atlasStyle = (i: number) => ({ backgroundPosition: `${((i % 6) / 5) * 100}% ${(Math.floor(i / 6) / 4) * 100}%` });
function Thumb({ c, x }: { c: string; x: any }) {
  if (c === "products") return <span className="th atl" style={x.img ? undefined : atlasStyle(x.atlas ?? 0)}>{x.img ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={B(x.img)} alt="" /> : null}</span>;
  const id = x[SCH[c].thumb || ""];
  return id ? <span className="th">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={B(id)} alt="" /></span> : null;
}

/* ---------- overview ---------- */
export function ViewOverview({ ctx }: { ctx: Ctx }) {
  const { t, data, setSec, lang } = ctx;
  const c = data.content, P = c.products;
  const pub = P.filter((p) => p.status !== "draft"), priced = P.filter((p) => Number(p.price) > 0);
  const pct = P.length ? Math.round((priced.length / P.length) * 100) : 0;
  const card = (n: string | number, l: string, go: string) => <button className="adm-card" onClick={() => setSec(go)}><b>{n}</b><span>{l}</span></button>;
  return (
    <>
      <Header ctx={ctx} sec="overview" />
      <div className="adm-cards">
        {card(P.length, t.ov.products, "products")}{card(pub.length, t.ov.published, "products")}{card(priced.length + " / " + P.length, t.ov.priced, "products")}
        {card(c.projects.length, t.ov.projects, "projects")}{card(c.slides.length, t.ov.slides, "slides")}
      </div>
      <div className="adm-panel"><h3>{t.ov.how}</h3><ol className="how"><li>{t.ov.s1}</li><li>{t.ov.s2}</li><li>{t.ov.s3}</li></ol>
        <div className="row" style={{ marginTop: 14 }}><a className="btn btn-p" href={`/${lang}`} target="_blank" rel="noopener"><span>{t.ov.open}</span></a></div></div>
      <div className="adm-panel"><h3>{t.ov.priced}</h3><div className="meter"><span style={{ width: pct + "%" }}></span></div><p className="adm-sub" style={{ marginTop: 8 }}>{pct}%</p></div>
      <div className="adm-panel"><h3>{t.ov.tip}</h3><div className="tips">
        <button onClick={() => setSec("products")}>{t.ov.tip1}<Arrow /></button><button onClick={() => setSec("projects")}>{t.ov.tip2}<Arrow /></button>
        <button onClick={() => setSec("texts")}>{t.ov.tip3}<Arrow /></button><button onClick={() => setSec("settings")}>{t.ov.tip4}<Arrow /></button>
      </div></div>
      <p className="adm-sub" style={{ marginTop: 20 }}>{t.live}</p>
    </>
  );
}

/* ---------- products ---------- */
export function ViewProducts({ ctx }: { ctx: Ctx }) {
  const { t, data, op, setEdit, lang } = ctx;
  const [q, setQ] = useState("");
  const [fin, setFin] = useState("all");
  const [setAll, setSetAll] = useState("");
  const [pctV, setPctV] = useState("");
  const s = q.trim().toLowerCase();
  const list = data.content.products.filter((p) => (fin === "all" || p.finish === fin) && (!s || String(p.name).toLowerCase().includes(s)));
  const un = list.filter((p) => !(Number(p.price) > 0)).length;
  const patch = (p: Product, d: Record<string, unknown>) => op(() => data.write("products", p.id, { ...p, ...d }), t.saved);

  const bulk = async (kind: "set" | "pct") => {
    const val = Number(kind === "set" ? setAll : pctV);
    if (!list.length || !isFinite(val) || (kind === "set" && val <= 0) || (kind === "pct" && val === 0)) return;
    await op(async () => {
      for (const p of list) {
        const np = kind === "set" ? val : Number(p.price) > 0 ? Math.round(Number(p.price) * (1 + val / 100)) : null;
        if (np != null) await data.write("products", p.id, { ...p, price: np });
      }
    }, t.saved);
  };

  return (
    <>
      <Header ctx={ctx} sec="products" />
      <div className="adm-bar">
        <input className="inp" style={{ maxWidth: 280 }} placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
        {["all", "Polished", "Matt", "Soft"].map((k) => <button key={k} className={"chip" + (fin === k ? " on" : "")} onClick={() => setFin(k)}>{k === "all" ? (lang === "ar" ? "الكل" : "All") : t.v[k]}</button>)}
        <span className="adm-sub" style={{ marginInlineStart: "auto" }}>{list.length} {t.pr.shown} · {un} {t.pr.unpriced}</span>
      </div>
      <div className="adm-panel bulk"><h3>{t.pr.bulk}</h3>
        <div className="adm-bar" style={{ margin: 0 }}>
          <label>{t.pr.setall}<input className="inp" type="number" min="0" style={{ width: 120 }} value={setAll} onChange={(e) => setSetAll(e.target.value)} /></label>
          <button className="btn btn-g" onClick={() => bulk("set")}><span>{t.pr.apply}</span></button>
          <label>{t.pr.pct}<input className="inp" type="number" style={{ width: 100 }} placeholder="+5" value={pctV} onChange={(e) => setPctV(e.target.value)} /></label>
          <button className="btn btn-g" onClick={() => bulk("pct")}><span>{t.pr.apply}</span></button>
        </div>
      </div>
      <div className="tbl-w"><table className="adm-t">
        <thead><tr><th></th><th>{t.f.name}</th><th>{t.f.finish}</th><th>{t.pr.perm2}</th><th>{t.pr.perslab}</th><th>{t.f.status}</th><th></th></tr></thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.id}>
              <td><Thumb c="products" x={p} /></td>
              <td><b className="ltr">{p.name}</b><br /><small>{t.v[p.tone] || ""}</small></td>
              <td>{t.v[p.finish] || p.finish}</td>
              <td><input className="inp pin" type="number" min="0" key={p.id + ":" + p.price} defaultValue={p.price ?? ""} aria-label={t.f.price}
                onBlur={(e) => { const v = e.target.value === "" ? null : Number(e.target.value); if (v !== (p.price ?? null)) patch(p, { price: v }); }} /></td>
              <td className="ltr">{Number(p.price) > 0 ? Math.round(Number(p.price) * SLAB_AREA).toLocaleString("en-US") : "—"}</td>
              <td><select className="inp" value={p.status || "published"} aria-label={t.f.status} onChange={(e) => patch(p, { status: e.target.value })}>
                {["published", "draft", "soldout"].map((x) => <option key={x} value={x}>{t.v[x]}</option>)}</select></td>
              <td className="acts"><button className="icon-btn chm chm-s" onClick={() => setEdit({ c: "products", id: p.id, data: JSON.parse(JSON.stringify(p)) })} aria-label={t.edit}><Ico d={PEN} /></button></td>
            </tr>
          ))}
          {!list.length && <tr><td colSpan={7} className="adm-sub" style={{ padding: 30 }}>{t.empty}</td></tr>}
        </tbody>
      </table></div>
    </>
  );
}

/* ---------- generic ordered list ---------- */
export function ViewList({ ctx, sec }: { ctx: Ctx; sec: string }) {
  const { t, data, op, setEdit, lang } = ctx;
  const sc = SCH[sec];
  const list = ((data.content as any)[sec] as Doc[]) || [];
  const move = async (i: number, d: number) => {
    const j = i + d; if (j < 0 || j >= list.length) return;
    const a = list[i], b = list[j], oa = a.order ?? i, ob = b.order ?? j;
    await op(async () => { await data.write(sec, a.id, { ...a, order: ob === oa ? ob + d : ob }); await data.write(sec, b.id, { ...b, order: oa }); });
  };
  const has = (k: string) => sc.fields.some((f) => f[0] === k);
  return (
    <>
      <Header ctx={ctx} sec={sec} />
      <div className="tbl-w"><table className="adm-t"><tbody>
        {list.map((x: any, i) => (
          <tr key={x.id}>
            <td style={{ width: 64 }}><Thumb c={sec} x={x} /></td>
            <td><b>{loc(lang, x, sc.title) || "—"}</b>
              {has("desc") ? <><br /><small>{loc(lang, x, "desc")}</small></> : has("scope") ? <><br /><small>{loc(lang, x, "scope")} · {x.contractor || ""}</small></> : has("count") ? <><br /><small>{loc(lang, x, "count")}</small></> : null}
              {x.status === "draft" && <><br /><small>{t.v.draft}</small></>}</td>
            <td className="acts">
              <button className="icon-btn chm chm-s" onClick={() => move(i, -1)} aria-label={t.up} disabled={i === 0}><Ico d="M12 19V5M6 11l6-6 6 6" /></button>
              <button className="icon-btn chm chm-s" onClick={() => move(i, 1)} aria-label={t.down} disabled={i === list.length - 1}><Ico d="M12 5v14M6 13l6 6 6-6" /></button>
              <button className="icon-btn chm chm-s" onClick={() => setEdit({ c: sec, id: x.id, data: JSON.parse(JSON.stringify(x)) })} aria-label={t.edit}><Ico d={PEN} /></button>
            </td>
          </tr>
        ))}
        {!list.length && <tr><td className="adm-sub" style={{ padding: 30 }}>{t.empty}</td></tr>}
      </tbody></table></div>
    </>
  );
}

/* ---------- page texts ---------- */
export function ViewTexts({ ctx }: { ctx: Ctx }) {
  const { t, data, op, lang } = ctx;
  const ov = data.content.texts;
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  const [ver, setVer] = useState(0);
  const save = (g: string) => {
    const root = refs.current[g]; if (!root) return;
    const cur = JSON.parse(JSON.stringify(ov)) as { en: Record<string, string>; ar: Record<string, string> };
    root.querySelectorAll<HTMLTextAreaElement>("[data-tk]").forEach((el) => {
      const k = el.dataset.tk!, l = el.dataset.tl as "en" | "ar", v = el.value.trim();
      if (v && v !== T[l][k]) cur[l][k] = v; else delete cur[l][k];
    });
    op(() => data.write("cfg", "texts", cur), t.saved).then(() => setVer((x) => x + 1));
  };
  return (
    <>
      <Header ctx={ctx} sec="texts" />
      {GROUPS.map(([g, keys]) => (
        <details className="adm-panel grp" key={g}>
          <summary>{t.grpn[g]}</summary>
          <div ref={(el) => { refs.current[g] = el; }} key={ver}>
            {keys.map((k) => (
              <div className="tk" key={k}>
                <h4>{keyLabel(k)}</h4>
                <div className="f2">
                  <div className="fld"><label>{t.en}</label><textarea className="inp" data-tk={k} data-tl="en" placeholder={T.en[k]} defaultValue={ov.en?.[k] ?? ""} /></div>
                  <div className="fld"><label>{t.ar}</label><textarea className="inp" dir="rtl" data-tk={k} data-tl="ar" placeholder={T.ar[k]} defaultValue={ov.ar?.[k] ?? ""} /></div>
                </div>
              </div>
            ))}
            <div className="row" style={{ marginTop: 14 }}><button className="btn btn-p" onClick={() => save(g)}><span>{t.save}</span></button></div>
          </div>
        </details>
      ))}
      <p className="adm-sub" style={{ marginTop: 16 }}>{lang === "ar" ? "اترك الحقل فارغًا لاستخدام النص الافتراضي (يظهر باهتًا داخل الحقل)." : "Leave a field empty to use the default text (shown faded inside the field)."}</p>
    </>
  );
}

/* ---------- image field ---------- */
function ImgField({ label, value, onChange, ctx }: { label: string; value: string; onChange: (v: string) => void; ctx: Ctx }) {
  const { t, data, toast } = ctx;
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    toast(t.uploading);
    try { onChange(await data.upload(f)); toast(t.saved); } catch { toast(t.err, true); }
    e.target.value = "";
  };
  return (
    <div className="fld"><label>{label}</label>
      <div className="imgf">
        <span className="pv">{value ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={B(value)} alt="" /> : <em>{t.noimg}</em>}</span>
        <div><label className="btn btn-g" style={{ cursor: "pointer" }}><span>{value ? t.replace : t.upload}</span><input type="file" accept="image/*" style={{ display: "none" }} onChange={onFile} /></label></div>
      </div>
    </div>
  );
}

/* ---------- settings ---------- */
export function ViewSettings({ ctx }: { ctx: Ctx }) {
  const { t, data, op, lang } = ctx;
  const ar = lang === "ar", st = t.st;
  const [s, setS] = useState<Record<string, any>>(() => JSON.parse(JSON.stringify(data.content.site)));
  const fileRef = useRef<HTMLInputElement>(null);
  const [arm, setArm] = useState(false);
  const set = (k: string, v: any) => setS((p) => ({ ...p, [k]: v }));
  const inp = (k: string, ltr?: boolean) => (
    <div className="fld" key={k}><label>{st[k]}</label><input className="inp" value={s[k] ?? ""} onChange={(e) => set(k, e.target.value)} style={ltr ? { direction: "ltr", textAlign: "start" } : undefined} /></div>
  );
  const dl = () => {
    const u = URL.createObjectURL(new Blob([data.exportJson()], { type: "application/json" }));
    const a = document.createElement("a"); a.href = u; a.download = "astoh-content-backup.json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
  };
  const imp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => op(() => data.importJson(String(r.result)), t.saved);
    r.readAsText(f); e.target.value = "";
  };
  return (
    <>
      <Header ctx={ctx} sec="settings" />
      <div className="adm-panel"><h3>{st.prices}</h3><div className="f3">
        <div className="fld"><label>{st.show}</label><select className="inp" value={s.showPrices === false ? "0" : "1"} onChange={(e) => set("showPrices", e.target.value === "1")}><option value="1">✓</option><option value="0">✕</option></select></div>
        <div className="fld"><label>{st.unit}</label><select className="inp" value={s.priceUnit === "slab" ? "slab" : "m2"} onChange={(e) => set("priceUnit", e.target.value)}><option value="m2">{st.m2}</option><option value="slab">{st.slab}</option></select></div>
        {inp("currency", true)}
      </div></div>
      <div className="adm-panel"><h3>{st.contact}</h3><div className="f3">{["whatsapp", "phone", "web", "emailSales", "emailGeneral", "crn"].map((k) => inp(k, true))}</div></div>
      <div className="adm-panel"><h3>{st.hours}</h3><div className="f2">{["hoursEn", "hoursAr", "hours2En", "hours2Ar", "headEn", "headAr", "factoriesEn", "factoriesAr", "showroomsEn", "showroomsAr"].map((k) => inp(k))}</div></div>
      <div className="adm-panel"><h3>{st.social}</h3><div className="f3">{["facebook", "instagram", "tiktok"].map((k) => inp(k, true))}</div></div>
      <div className="adm-panel"><h3>{st.imgs}</h3><div className="f2">
        {(["kitchen", "interior", "techPanel", "techCnc"] as const).map((k) => (
          <ImgField key={k} ctx={ctx} label={st[k]} value={s.img?.[k] || IMG[k]} onChange={(v) => setS((p) => ({ ...p, img: { ...(p.img || {}), [k]: v } }))} />
        ))}
      </div></div>
      <div className="adm-panel"><h3>{ar ? "النسخ الاحتياطي" : "Backup & restore"}</h3>
        <p className="adm-sub" style={{ margin: "0 0 14px" }}>{ar ? "كل التعديلات محفوظة على السيرفر. صدّر نسخة احتياطية لحفظها." : "All edits are stored on the server. Export a backup to keep a copy."}</p>
        <div className="row">
          <button className="btn btn-g" onClick={dl}><span>{ar ? "تصدير البيانات" : "Export data"}</span></button>
          <label className="btn btn-g" style={{ cursor: "pointer" }}><span>{ar ? "استيراد بيانات" : "Import data"}</span><input ref={fileRef} type="file" accept="application/json" style={{ display: "none" }} onChange={imp} /></label>
          <button className="btn btn-g" onClick={() => op(() => data.deleteDemo(), t.saved)}><span>{ar ? "حذف كل البيانات التجريبية" : "Delete all demo data"}</span></button>
          <button className="btn btn-g" onClick={() => { if (arm) { setArm(false); op(() => data.resetToSeed(), t.saved); } else setArm(true); }}><span>{arm ? t.confirm : ar ? "العودة للبيانات الأصلية" : "Reset to original content"}</span></button>
        </div>
      </div>
      <UsersPanel ctx={ctx} />
      <div className="row"><button className="btn btn-p" onClick={() => op(() => data.write("cfg", "site", s), t.saved)}><span>{t.save}</span></button></div>
    </>
  );
}

/* ---------- edit drawer ---------- */
export function Drawer({ ctx }: { ctx: Ctx }) {
  const { t, data, op, edit, setEdit } = ctx;
  const [arm, setArm] = useState(false);
  if (!edit) return null;
  const sc = SCH[edit.c], d = edit.data, isNew = !edit.id;
  const set = (k: string, v: any) => setEdit({ ...edit, data: { ...d, [k]: v } });
  const lab = (k: string, ar?: boolean) => t.f[k] + (ar ? " " + t.arSuffix : "");

  const field = (f: FieldDef, ar: boolean) => {
    const k = f[0] + (ar ? "Ar" : ""), v = d[k] ?? "";
    const dir = ar ? "rtl" : undefined;
    if (f[1] === "text") return <div className="fld" key={k}><label>{lab(f[0], ar)}</label><input className="inp" dir={dir} value={v} onChange={(e) => set(k, e.target.value)} /></div>;
    if (f[1] === "area") return <div className="fld" key={k}><label>{lab(f[0], ar)}</label><textarea className="inp" dir={dir} value={v} onChange={(e) => set(k, e.target.value)} /></div>;
    if (f[1] === "num") return (
      <div className="fld" key={k}><label>{lab(f[0]) + (f[0] === "price" ? " — " + t.pr.perm2 : "")}</label>
        <input className="inp" type="number" min="0" value={v ?? ""} onChange={(e) => set(k, e.target.value === "" ? null : Number(e.target.value))} />
        {f[0] === "price" && <small className="adm-sub">{t.pr.slabHint}</small>}</div>
    );
    if (f[1] === "sel") return <div className="fld" key={k}><label>{lab(f[0])}</label><select className="inp" value={v} onChange={(e) => set(k, e.target.value)}>{(f[2] as string[]).map((o) => <option key={o} value={o}>{t.v[o]}</option>)}</select></div>;
    if (f[1] === "bool") return <label className="tog" key={k}><input type="checkbox" checked={!!d[k]} onChange={(e) => set(k, e.target.checked)} /><span>{lab(f[0])}</span></label>;
    if (f[1] === "img") return <ImgField key={k} ctx={ctx} label={lab(f[0])} value={v} onChange={(x) => set(k, x)} />;
    return null;
  };

  const orderNext = () => (((data.content as any)[edit.c] as Doc[]).reduce((m, x) => Math.max(m, x.order ?? 0), 0) || 0) + 1;
  const save = async () => {
    if (!String(d[sc.title] ?? "").trim()) { ctx.toast(t.f[sc.title] + " ?", true); return; }
    const ok = await op(async () => {
      if (edit.id) await data.write(edit.c, edit.id, d);
      else await data.write(edit.c, edit.c.slice(0, 2) + Date.now().toString(36), { ...d, order: orderNext() });
    }, t.saved);
    if (ok) setEdit(null);
  };
  const del = async () => {
    if (!arm) { setArm(true); return; }
    const ok = await op(() => data.remove(edit.c, edit.id!), t.deleted);
    if (ok) setEdit(null);
  };

  return (
    <div className="drw-bg" onClick={() => setEdit(null)}>
      <aside className="drw" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="drw-h"><h2>{isNew ? t.add : t.edit} — {t.nav[edit.c]}</h2>
          <button className="icon-btn chm chm-s" onClick={() => setEdit(null)} aria-label={t.cancel}><Ico d="M6 6l12 12M18 6L6 18" /></button></div>
        <div className="drw-b">{sc.fields.map((f) => [field(f, false), (f[1] === "text" || f[1] === "area") && f[2] === 1 ? field(f, true) : null])}</div>
        <div className="drw-f">
          <button className="btn btn-p" onClick={save}><span>{t.save}</span></button>
          <button className="btn btn-g" onClick={() => setEdit(null)}><span>{t.cancel}</span></button>
          {!isNew && <button className="btn btn-g" onClick={del} style={{ marginInlineStart: "auto" }}><span>{arm ? t.confirm : t.del}</span></button>}
        </div>
      </aside>
    </div>
  );
}
