"use client";

import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { B, IMG } from "@/lib/assets";
import { loc, rootStyle, type Theme } from "@/lib/i18n";
import { supabaseBrowser } from "@/lib/supabase";
import type { Lang } from "@/lib/texts";
import type { Doc } from "@/lib/types";
import { Arrow } from "../site/ui";
import { AD, NAVG, NAV_ICON, SCH } from "./strings";
import { useAdminData } from "./useAdminData";
import { Drawer, Ico, ViewList, ViewOverview, ViewProducts, ViewSettings, ViewTexts, type Ctx } from "./views";

type Toast = { id: number; msg: string; bad?: boolean };

export default function AdminApp() {
  const sb = supabaseBrowser();
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);
  const [sec, setSec] = useState("overview");
  const [edit, setEdit] = useState<{ c: string; id: string | null; data: Record<string, unknown> } | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const ar = lang === "ar";
  const t = AD[lang];

  const data = useAdminData(isAdmin === true);

  useEffect(() => {
    if (matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
    sb.auth.getSession().then(({ data: d }) => setSession(d.session));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setTimeout(() => setSession(s), 0));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  useEffect(() => {
    if (session === undefined) return;
    if (!session) { setIsAdmin(false); return; }
    sb.from("admins").select("user_id").eq("user_id", session.user.id).maybeSingle().then(({ data: d, error }) => setIsAdmin(!error && !!d));
  }, [session, sb]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.body.style.background = theme === "dark" ? "#090A0A" : "#FFFFFF";
  }, [lang, ar, theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setEdit(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toast = useCallback((msg: string, bad?: boolean) => {
    const id = Date.now() + Math.random();
    setToasts((x) => [...x, { id, msg, bad }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), 2400);
  }, []);
  const op = useCallback(async (fn: () => Promise<unknown>, ok?: string) => {
    try { await fn(); if (ok) toast(ok); return true; } catch { toast(t.err, true); return false; }
  }, [toast, t.err]);

  const root = (children: React.ReactNode) => (
    <div className="astoh" dir={ar ? "rtl" : "ltr"} lang={lang} data-theme={theme} style={rootStyle(lang, theme)}>
      {children}
      {toasts.map((x) => <div key={x.id} className={"toast" + (x.bad ? " bad" : "")}>{x.msg}</div>)}
    </div>
  );

  /* ---------- sign in ---------- */
  if (session === undefined || (session && isAdmin === undefined)) {
    return root(<div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}><p className="adm-sub">…</p></div>);
  }
  if (!session || !isAdmin) {
    return root(<Login ar={ar} signedIn={!!session} onError={(m) => toast(m, true)} onLang={() => setLang(ar ? "en" : "ar")} />);
  }

  const ctx: Ctx = { lang, t, data, op, toast, edit, setEdit, sec, setSec };
  const body = sec === "overview" ? <ViewOverview ctx={ctx} /> : sec === "products" ? <ViewProducts ctx={ctx} /> : sec === "texts" ? <ViewTexts ctx={ctx} /> : sec === "settings" ? <ViewSettings ctx={ctx} /> : <ViewList ctx={ctx} sec={sec} />;

  return root(
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="t-l" src={B(IMG.logoB)} alt="ASTOH" width={130} height={30} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="t-d" src={B(IMG.logoW)} alt="ASTOH" width={130} height={30} />
          <span>{t.brand}</span>
        </div>
        {NAVG.map(([g, secs]) => (
          <div key={g}>
            <p className="adm-g">{t.grp[g]}</p>
            {secs.map((k) => (
              <button key={k} className={"adm-n" + (sec === k ? " on" : "")} onClick={() => { setSec(k); setEdit(null); window.scrollTo(0, 0); }}>
                <Ico d={NAV_ICON[k]} /><span>{t.nav[k]}</span>
              </button>
            ))}
          </div>
        ))}
        <div className="adm-side-f">
          <button className="adm-n" onClick={() => sb.auth.signOut()}><Ico d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9" /><span>{ar ? "تسجيل الخروج" : "Sign out"}</span></button>
          <Link className="adm-n" href={`/${lang}`}><Ico d="M14 3h7v7M10 14L21 3M21 14v7H3V3h7" /><span>{t.view}</span></Link>
        </div>
      </aside>
      <main className="adm-main">
        <div className="adm-bar2">
          <span className="adm-sub">{t.live}</span>
          <span className="adm-act">
            <button className="icon-btn chm chm-s" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Theme">
              <Ico d={theme === "light" ? "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" : "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2"} />
            </button>
            <button className="lang-btn chm chm-s" onClick={() => setLang(ar ? "en" : "ar")}>{ar ? "EN" : "ع"}</button>
          </span>
        </div>
        {body}
      </main>
      {edit && <Drawer ctx={ctx} />}
    </div>
  );
}

// Supabase Auth needs an email, so a username maps to <username>@admin.astoh.sa behind the scenes.
const toLoginEmail = (u: string) => { const x = u.trim().toLowerCase(); return x.includes("@") ? x : x + "@admin.astoh.sa"; };

function Login({ ar, signedIn, onError, onLang }: { ar: boolean; signedIn: boolean; onError: (m: string) => void; onLang: () => void }) {
  const sb = supabaseBrowser();
  const [email, setEmail] = useState(""); // holds the username
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const L = ar
    ? { h: "تسجيل الدخول إلى لوحة التحكم", e: "اسم المستخدم", p: "كلمة المرور", go: "دخول", no: "هذا الحساب لا يملك صلاحية الإدارة.", out: "تسجيل الخروج", back: "العودة للموقع", bad: "بيانات الدخول غير صحيحة" }
    : { h: "Sign in to the dashboard", e: "Username", p: "Password", go: "Sign in", no: "This account does not have admin access.", out: "Sign out", back: "Back to website", bad: "Wrong email or password" };
  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email: toLoginEmail(email), password: pw });
    setBusy(false);
    if (error) onError(L.bad);
  };
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", padding: 24 }}>
      <form className="adm-panel" style={{ width: "100%", maxWidth: 400 }} onSubmit={submit}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="t-l" src={B(IMG.logoB)} alt="ASTOH" width={130} height={30} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="t-d" src={B(IMG.logoW)} alt="ASTOH" width={130} height={30} />
        <h3 style={{ margin: "18px 0" }}>{L.h}</h3>
        {signedIn ? (
          <>
            <div className="adm-note">{L.no}</div>
            <div className="row" style={{ marginTop: 14 }}><button type="button" className="btn btn-g" onClick={() => sb.auth.signOut()}><span>{L.out}</span></button></div>
          </>
        ) : (
          <>
            <div className="fld"><label>{L.e}</label><input className="inp" type="text" autoCapitalize="none" autoCorrect="off" autoComplete="username" style={{ direction: "ltr" }} value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div className="fld"><label>{L.p}</label><input className="inp" type="password" autoComplete="current-password" style={{ direction: "ltr" }} value={pw} onChange={(e) => setPw(e.target.value)} required /></div>
            <div className="row" style={{ marginTop: 14 }}>
              <button type="submit" className="btn btn-p" disabled={busy}><span>{L.go}</span></button>
              <Link className="btn btn-g" href="/en"><span>{L.back}</span></Link>
              <button type="button" className="lang-btn chm chm-s" onClick={onLang}>{ar ? "EN" : "ع"}</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}

export { Arrow, loc };
export type { Doc };
void SCH;
