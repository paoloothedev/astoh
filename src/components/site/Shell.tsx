"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { B, IMG } from "@/lib/assets";
import { FOOT, hrefOf, makeTx, rootStyle, type Route, type Theme } from "@/lib/i18n";
import { T, type Lang } from "@/lib/texts";
import type { SiteCfg, TextOverrides } from "@/lib/types";


const CARET = (
  <svg className="caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Shell({ lang, site, texts, children }: { lang: Lang; site: SiteCfg; texts: TextOverrides; children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const pathname = usePathname() || `/${lang}`;
  const ar = lang === "ar";
  const tx = makeTx(lang, texts);

  useEffect(() => {
    const saved = localStorage.getItem("astoh-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
    else if (matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
  }, []);
  useEffect(() => {
    document.body.style.background = theme === "dark" ? "#090A0A" : "#FFFFFF";
  }, [theme]);

  const toggleTheme = () => {
    const n: Theme = theme === "light" ? "dark" : "light";
    setTheme(n);
    localStorage.setItem("astoh-theme", n);
  };
  const otherLang: Lang = ar ? "en" : "ar";
  const langHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, "/" + otherLang) || "/" + otherLang;

  const lbl = ar ? ["المنتجات", "لماذا أسطح", "المشاريع", "أين تجدنا", "الشركة", "الاستدامة"] : ["Products", "Why ASTOH", "Projects", "Where to buy", "Company", "Sustainability"];
  const subP = FOOT[lang][0], subC = FOOT[lang][1];
  const subCMap: Route[] = ["about", "contact", "about", "about", "contact"];
  const h = (r: Route) => hrefOf(lang, r);

  const cols = FOOT[lang];
  const titles = ar ? ["المنتجات", "الشركة", "الدعم"] : ["Products", "Company", "Support"];
  const footMap: Route[][] = [["products", "products", "products", "products", "products", "products"], ["about", "contact", "about", "about", "contact"], ["home", "contact", "contact", "products"]];
  const hours = ar ? [site.hoursAr, site.hours2Ar] : [site.hoursEn, site.hours2En];
  const wa = site.whatsapp || "";

  return (
    <div className="astoh" dir={ar ? "rtl" : "ltr"} lang={lang} data-theme={theme} style={rootStyle(lang, theme)}>
      <header className="hdr in-drop">
        <div className="wrap hdr-in">
          <Link className="logo" href={h("home")} aria-label="ASTOH">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t-l" src={B(IMG.logoB)} alt="" width={156} height={36} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t-d" src={B(IMG.logoW)} alt="" width={156} height={36} />
          </Link>
          <nav className="nav-links" aria-label="Primary">
            <div className="nl-w">
              <Link className="nl" href={h("products")}><span>{lbl[0]}</span>{CARET}</Link>
              <div className="sub">{subP.map((l) => <Link key={l} href={h("products")}>{l}</Link>)}</div>
            </div>
            <div className="nl-w"><Link className="nl" href={h("about")}><span>{lbl[1]}</span></Link></div>
            <div className="nl-w"><Link className="nl" href={h("projects")}><span>{lbl[2]}</span></Link></div>
            <div className="nl-w"><Link className="nl" href={h("contact")}><span>{lbl[3]}</span></Link></div>
            <div className="nl-w">
              <Link className="nl" href={h("about")}><span>{lbl[4]}</span>{CARET}</Link>
              <div className="sub">{subC.map((l, i) => <Link key={l} href={h(subCMap[i])}>{l}</Link>)}</div>
            </div>
          </nav>
          <div className="hdr-act">
            <button className="icon-btn chm chm-s" onClick={toggleTheme} aria-label={tx("themeLabel")}>
              <span className="ico-sw" style={{ display: "inline-flex" }}>
                {theme === "light" ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
                )}
              </span>
            </button>
            <Link className="lang-btn chm chm-s" href={langHref} hrefLang={otherLang} aria-label={tx("langLabel")}>{ar ? "EN" : "ع"}</Link>
          </div>
        </div>
      </header>

      {children}

      <footer id="footer" className="ftr">
        <div className="field" aria-hidden="true"></div>
        <div className="wrap">
          <div className="ftr-grid">
            <div className="ftr-b rv">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={B(IMG.logoW)} alt="ASTOH" width={190} height={44} />
              <p className="ftr-p">{tx("footBlurb")}</p>
              <div className="soc">
                <a className="chm chm-s" href={site.facebook || "#"}>Facebook</a>
                <a className="chm chm-s" href={site.instagram || "#"}>Instagram</a>
                <a className="chm chm-s" href={`https://wa.me/${wa}`}>WhatsApp</a>
                <a className="chm chm-s" href={site.tiktok || "#"}>TikTok</a>
              </div>
            </div>
            {cols.map((c, i) => (
              <div className="rv" style={{ ["--i" as string]: i + 1 }} key={i}>
                <h4 className="ftr-h">{titles[i]}</h4>
                <ul className="ftr-l">{c.map((l, j) => <li key={l}><Link href={h(footMap[i][j])}>{l}</Link></li>)}</ul>
              </div>
            ))}
            <div className="rv" style={{ ["--i" as string]: 4 }}>
              <h4 className="ftr-h">{ar ? "تواصل معنا" : "Contact us"}</h4>
              <div className="ftr-t">
                <span className="ltr">{site.emailSales || ""}</span>
                <span className="ltr">{site.phone || ""}</span>
                <span>{hours[0] || ""}</span>
                <span>{hours[1] || ""}</span>
                <div className="cities">{(T[lang].cities as string[]).map((c) => <span className="chm chm-s" key={c}>{c}</span>)}</div>
              </div>
            </div>
          </div>
          <div className="ftr-bot">
            <span>{tx("copy")}</span>
            <span>{tx("crn")} <span className="ltr">{site.crn || ""}</span></span>
            <a href="#top">{tx("top")}</a>
          </div>
        </div>
      </footer>

      <div className="wa-w in-pop" style={{ ["--d" as string]: 8 }}>
        <span className="wa-ring chm chm-s" aria-hidden="true"></span>
        <a className="wa chm chm-s" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello ASTOH, I would like to request a quote for a stone product.")}`} aria-label="WhatsApp">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" /><path d="M8.5 9.2c.3 2.3 2.4 4.4 4.7 4.8l1.3-1.2-1.8-1.1-.8.6c-.7-.3-1.4-1-1.7-1.7l.6-.8-1.1-1.8z" /></svg>
        </a>
      </div>
    </div>
  );
}


