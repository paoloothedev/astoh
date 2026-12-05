"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { B } from "@/lib/assets";
import { hrefOf, pad } from "@/lib/i18n";
import type { Lang } from "@/lib/texts";
import type { Slide } from "@/lib/types";

type Props = { lang: Lang; slides: Slide[]; kicker: string; sub: string; cta: string; spec: string; emptyMsg: string };

export default function Cover({ lang, slides, kicker, sub, cta, spec, emptyMsg }: Props) {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const [more, setMore] = useState(false); // load the other slides only after the first paint
  const n = slides.length;

  const go = (k: number) => {
    setI(((k % n) + n) % n);
    setTick((t) => t + 1);
  };

  useEffect(() => {
    const id = setTimeout(() => setMore(true), 1200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => {
      setI((c) => (c + 1) % n);
      setTick((t) => t + 1);
    }, 4000);
    return () => clearInterval(id);
  }, [n, tick]);

  if (!n) {
    return (
      <section id="top" className="cover">
        <div className="cv-shade"></div>
        <div className="vw-c"><h3 style={{ fontSize: 40, fontWeight: 200 }}>ASTOH</h3><p>{emptyMsg}</p></div>
      </section>
    );
  }
  const cur = i % n;
  const anim = tick % 2 ? "olB" : "olA";

  return (
    <section id="top" className="cover">
      {slides.map((s, k) => (k > 0 && !more ? null : (
        <div className={"cv-bg" + (k === cur ? " on" : "")} key={s.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={B(s.bd)} alt="" fetchPriority={k === 0 ? "high" : "auto"} decoding="async" />
        </div>
      )))}
      <div className="cv-shade" aria-hidden="true"></div>
      <div className="cv-sw" aria-hidden="true">
        <div className="cv-sw-c chm">
          {slides.map((s, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={k === cur ? "on" : ""} src={B(s.swatch)} alt="" key={s.id} />
          ))}
          <span className="cv-chip">{spec}</span>
        </div>
        <svg className="cv-ol" viewBox="0 0 250 500" preserveAspectRatio="none">
          <path className="ol-bg" pathLength={1000} d="M18 1H219L249 31V499H1V18Q1 1 18 1Z" />
          <path className="ol-pr" pathLength={1000} d="M18 1H219L249 31V499H1V18Q1 1 18 1Z" style={{ animationName: anim }} />
        </svg>
      </div>
      <h1 className="cv-claim" aria-label="ASTOH">
        <div className="cv-claim-w" style={{ transform: `translateY(-${cur * 76}px)` }}>
          {slides.map((s) => <p className="cv-claim-i" key={s.id}>{s.slab}</p>)}
        </div>
      </h1>
      <div className="cv-cta">
        <Link className="btn btn-o" href={hrefOf(lang, "products")}><span>{cta}</span><span className="dot"></span></Link>
      </div>
      <div className="cv-th">
        {slides.map((s, k) => (
          <button className={"cv-t" + (k === cur ? " on" : "")} onClick={() => go(k)} aria-label={s.slab} key={s.id}>
            <span className="cv-t-c chm">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={B(s.swatch)} alt="" /></span>
            <svg className="cv-ol" viewBox="0 0 56 104" preserveAspectRatio="none" aria-hidden="true" style={{ display: k === cur ? "block" : "none" }}>
              <path className="ol-bg" pathLength={1000} d="M8 1H42L55 14V103H1V8Q1 1 8 1Z" />
              <path className="ol-pr" pathLength={1000} d="M8 1H42L55 14V103H1V8Q1 1 8 1Z" style={{ animationName: anim }} />
            </svg>
          </button>
        ))}
      </div>
      <div className="cv-copy">
        <p className="eyebrow in" style={{ ["--d" as string]: 3 }}><span className="eb-line"></span><span>{kicker}</span></p>
        <p className="cv-p in" style={{ ["--d" as string]: 4 }}>{sub}</p>
      </div>
      <div className="cv-count in" style={{ ["--d" as string]: 5 }}><b>{pad(cur + 1)}</b>/ {pad(n)}</div>
    </section>
  );
}
