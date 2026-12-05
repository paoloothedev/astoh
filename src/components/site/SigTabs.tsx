"use client";

import Link from "next/link";
import { useState } from "react";
import { B } from "@/lib/assets";
import { hrefOf, loc } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Tab } from "@/lib/types";

export default function SigTabs({ lang, tabs, cta }: { lang: Lang; tabs: Tab[]; cta: string }) {
  const [t, setT] = useState(0);
  const ti = t % Math.max(tabs.length, 1);
  return (
    <>
      <div className="vwtabs rv">
        {tabs.map((x, k) => (
          <button key={x.id} className={"chip" + (k === ti ? " on" : "")} onClick={() => setT(k)} aria-pressed={k === ti}>{loc(lang, x, "title")}</button>
        ))}
      </div>
      <div className="vw chm rv-p">
        {tabs.map((x, k) => (
          <div className={"vw-l" + (k === ti ? " on" : "")} key={x.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={B(x.bd)} alt="" loading="lazy" />
            <div className="vw-c">
              <h3>{loc(lang, x, "title")}</h3>
              <p>{loc(lang, x, "desc")}</p>
              <Link className="btn btn-o" href={hrefOf(lang, "products")} style={{ marginTop: 12 }}><span>{cta}</span><span className="dot"></span></Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
