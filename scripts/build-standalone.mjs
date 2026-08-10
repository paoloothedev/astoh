#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "standalone", "astoh.html");
const imgDir = join(root, "public", "images");
const logoPath = join(root, "public", "logo.png");

const en = JSON.parse(await readFile(join(root, "src", "messages", "en.json"), "utf8"));
const ar = JSON.parse(await readFile(join(root, "src", "messages", "ar.json"), "utf8"));

const SITE = {
  name: "ASTOH",
  companyName: "Astoh Industry Company",
  crn: "2051055844",
  phone: "00966537555694",
  phoneDisplay: "00966 53 755 5694",
  email: "Sales@gpmstone.com",
  whatsapp: "966537555694",
  address: "Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia",
  socials: {
    facebook: "https://www.facebook.com/share/auKdJL8FWEnyEuLf/?mibextid=hu50Ix",
    instagram: "https://www.instagram.com/_u/astoh_/?fbclid=IwAR1DEvGrB1Nk77Lq2N3BervlQ5b4NmzOE4zWJtslPpWgT3FRsqmKZwbpEds",
    whatsapp: "https://wa.me/966537555694",
    tiktok: "https://www.tiktok.com/@astoh_?_t=8k0a7IHfejp&_r=1",
  },
};

const PRODUCTS = [
  { slug: "sabbia", nameKey: "sabbia", image: "products/sabbia.webp" },
  { slug: "statuarietto", nameKey: "statuarietto", image: "products/statuarietto.webp" },
  { slug: "noir-desir", nameKey: "noirDesir", image: "products/noir-desir.webp" },
  { slug: "nero-greco", nameKey: "neroGreco", image: "products/nero-greco.webp" },
  { slug: "altissimo", nameKey: "altissimo", image: "products/altissimo.webp" },
  { slug: "sahara-noir", nameKey: "saharaNoir", image: "products/sahara-noir.webp" },
  { slug: "venato", nameKey: "venato", image: "products/venato.webp" },
  { slug: "nero-a-spacco", nameKey: "neroaSpacco", image: "products/nero-a-spacco.webp" },
  { slug: "bianco-a-spacco", nameKey: "biancoaSpacco", image: "products/bianco-a-spacco.webp" },
  { slug: "pietra-di-savoia-grigia", nameKey: "grigia", image: "products/pietra-di-savoia-grigia.webp" },
  { slug: "pietra-di-savoia-antracite", nameKey: "antracite", image: "products/pietra-di-savoia-antracite.webp" },
  { slug: "michelangelo", nameKey: "michelangelo", image: "products/michelangelo.webp" },
  { slug: "pietra-grey", nameKey: "grey", image: "products/pietra-grey.webp" },
  { slug: "bianco-lasa", nameKey: "biancoLasa", image: "products/bianco-lasa.webp" },
  { slug: "bianco-assoluto", nameKey: "assoluto", image: "products/bianco-assoluto.webp" },
  { slug: "diamind-cream", nameKey: "diamind", image: "products/diamind-cream.webp" },
  { slug: "cristallo-gold", nameKey: "gold", image: "products/cristallo-gold.webp" },
];

const FEATURED = ["sabbia", "sahara-noir", "cristallo-gold", "pietra-grey", "michelangelo", "venato"];

const slugToKey = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p.nameKey]));

const COLLECTIONS = [
  { href: "#collections", image: "home/countertop.webp", titleKey: "countertopsTitle", descKey: "countertopsDesc" },
  { href: "#products", image: "home/vanities.webp", titleKey: "vanitiesTitle", descKey: "vanitiesDesc" },
  { href: "#products", image: "home/big-slabs.webp", titleKey: "bigSlabsTitle", descKey: "bigSlabsDesc" },
];

async function encodeImage(relPath, maxW) {
  const src = join(imgDir, relPath);
  const out = join("/tmp", "astoh-standalone", relPath.replace(/\//g, "_") + ".webp");
  await mkdir(dirname(out), { recursive: true });
  const meta = await sharp(src).metadata();
  const width = Math.min(meta.width || maxW, maxW);
  await sharp(src).resize({ width }).webp({ quality: 70 }).toFile(out);
  const buf = await readFile(out);
  return `data:image/webp;base64,${buf.toString("base64")}`;
}

async function encodePng() {
  const buf = await readFile(logoPath);
  return `data:image/png;base64,${buf.toString("base64")}`;
}

async function downloadFonts() {
  const ua =
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
  const results = [];
  const jobs = [
    {
      family: "Montserrat",
      css: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap",
      subset: "latin",
    },
    {
      family: "Cairo",
      css: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap",
      subset: "arabic",
    },
  ];

  for (const job of jobs) {
    const res = await fetch(job.css, { headers: { "User-Agent": ua } });
    if (!res.ok) {
      console.warn(`font fetch failed for ${job.family}: ${res.status}`);
      continue;
    }
    const css = await res.text();
    const blocks = css.match(/\/\*\s*([a-z0-9-]+)\s*\*\/\s*@font-face\s*{[^}]+}/g) || [];
    let best = null;
    for (const block of blocks) {
      if (job.subset === "arabic" && !/\/\*\s*arabic\s*\*\//.test(block)) continue;
      if (job.subset === "latin" && !/\/\*\s*latin\s*\*\//.test(block)) continue;
      const urlMatch = block.match(/url\((https:[^)]+)\)/);
      if (!urlMatch) continue;
      const weight = block.match(/font-weight:\s*([^;]+)/)?.[1]?.trim() || "400";
      best = { url: urlMatch[1], weight };
      if (weight === "600" || weight === "700") break;
    }
    if (best) {
      const f = await fetch(best.url);
      const buf = Buffer.from(await f.arrayBuffer());
      results.push({
        family: job.family,
        weight: best.weight,
        data: `data:font/woff2;base64,${buf.toString("base64")}`,
      });
    }
  }
  return results;
}

const [heroImg, logo, fonts] = await Promise.all([
  encodeImage("home/countertop.webp", 1920),
  encodePng(),
  downloadFonts(),
]);

const productImages = {};
for (const p of PRODUCTS) {
  productImages[p.slug] = await encodeImage(p.image, 700);
}
const collectionImages = {};
for (const c of COLLECTIONS) {
  collectionImages[c.image] = await encodeImage(c.image, 1000);
}
const aboutImages = {
  why: await encodeImage("about/why.webp", 1000),
  vision: await encodeImage("about/vision.webp", 1000),
  focus: await encodeImage("about/focus.webp", 1000),
};

const fontFace = fonts
  .map(
    (f) =>
      `@font-face{font-family:'${f.family}';font-style:normal;font-weight:${f.weight};font-display:swap;src:url(${f.data}) format('woff2');}`,
  )
  .join("\n");

const i18nEn = JSON.stringify(en);
const i18nAr = JSON.stringify(ar);
const productsJson = JSON.stringify(PRODUCTS);
const featuredJson = JSON.stringify(FEATURED);

const html = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>ASTOH | Premium Stone Manufacturer</title>
<meta name="description" content="${en.metadata.description}"/>
<style>
${fontFace}
:root{--bg:#111;--bg2:#161616;--card:#1d1d1d;--fg:#f4f4f4;--muted:#b0b0b0;--border:rgba(255,255,255,.1);--primary:#f4f4f4;--primary-fg:#1a1a1a;--silestone:#c8102e;--dekton:#2a7590;--laminam:#1f6b4f;}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--fg);font-family:Montserrat,'Segoe UI',sans-serif;line-height:1.6;overflow-x:hidden}
body.ar{font-family:Cairo,'Segoe UI',sans-serif}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}
h1,h2,h3{text-transform:uppercase;letter-spacing:.04em;font-weight:600;line-height:1.1}
.eyebrow{font-size:11px;letter-spacing:.35em;text-transform:uppercase;color:var(--primary);font-weight:500;margin-bottom:12px}
/* nav */
nav{position:fixed;inset:0 0 auto;z-index:50;background:rgba(17,17,17,.85);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:72px}
.brand{display:flex;align-items:center;gap:10px;font-weight:600;letter-spacing:.12em}
.brand img{width:36px;height:36px;border-radius:50%;object-fit:cover}
.nav-links{display:flex;align-items:center;gap:28px}
.nav-links a{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);transition:color .2s}
.nav-links a:hover{color:var(--fg)}
.lang-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border);background:transparent;color:var(--fg);border-radius:999px;padding:8px 14px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit}
.lang-btn:hover{border-color:var(--primary)}
.burger{display:none;background:none;border:none;color:var(--fg);cursor:pointer}
/* hero */
.hero{position:relative;min-height:100svh;display:flex;align-items:center;justify-content:flex-start;overflow:hidden}
.hero-bg{position:absolute;inset:0;object-fit:cover;width:100%;height:100%}
.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.7),rgba(0,0,0,.55) 40%,var(--bg))}
.hero-content{position:relative;z-index:2;max-width:720px;padding-top:96px}
.hero h1{font-size:clamp(44px,8vw,96px);font-weight:500;color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.6);min-height:1.2em}
.cursor{display:inline-block;width:5px;height:.9em;background:var(--primary);margin-left:4px;vertical-align:middle;animation:blink 1s step-end infinite}
@keyframes blink{50%{opacity:0}}
.hero-sub{margin-top:24px;max-width:600px;color:rgba(255,255,255,.75);font-size:16px}
.hero-ctas{display:flex;gap:12px;margin-top:40px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 28px;border-radius:999px;font-size:13px;font-weight:500;cursor:pointer;border:none;font-family:inherit}
.btn-primary{background:var(--primary);color:var(--primary-fg)}
.btn-primary:hover{opacity:.85}
.btn-ghost{border:1px solid rgba(255,255,255,.25);color:#fff;background:rgba(255,255,255,.05)}
.btn-ghost:hover{border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.1)}
.scroll-down{position:absolute;bottom:32px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.3);border-radius:999px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;animation:bounce 2s infinite}
@keyframes bounce{50%{transform:translate(-50%,8px)}}
/* sections */
section{padding:88px 0}
.sec-head h2{font-size:clamp(28px,4vw,44px);max-width:24ch}
.sec-head p{margin-top:16px;color:var(--muted);max-width:52ch}
/* collections */
.collections{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.col-card{position:relative;border-radius:16px;overflow:hidden;border:1px solid var(--border);aspect-ratio:4/5;display:block}
.col-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s ease}
.col-card:hover img{transform:scale(1.1)}
.col-card::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,.2) 60%,transparent)}
.col-info{position:absolute;inset:auto 0 0;padding:28px;z-index:2}
.col-info h3{color:#fff;font-size:26px}
.col-info p{margin-top:8px;color:rgba(255,255,255,.7);font-size:14px;max-width:22ch}
/* products */
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.grid-2{grid-template-columns:repeat(2,1fr)}
.card{background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:transform .3s}
.card:hover{transform:translateY(-4px)}
.card img{aspect-ratio:4/3;width:100%;object-fit:cover}
.card-body{padding:20px}
.card-body h3{font-size:18px}
.card-body p{margin-top:8px;color:var(--muted);font-size:13px}
/* stats */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:48px}
.stat{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:24px;text-align:center}
.stat b{font-size:34px;font-weight:600;color:var(--primary);display:block}
.stat span{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
/* partners */
.partners{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.partner{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:32px;position:relative;overflow:hidden}
.partner::before{content:'';position:absolute;inset:0 0 auto;height:4px}
.partner h3{font-size:22px}
.partner p{margin-top:8px;color:var(--muted);font-size:14px}
.partner.silestone::before{background:var(--silestone)}.partner.silestone h3{color:var(--silestone)}
.partner.dekton::before{background:var(--dekton)}.partner.dekton h3{color:var(--dekton)}
.partner.laminam::before{background:var(--laminam)}.partner.laminam h3{color:var(--laminam)}
/* about */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.about-grid img{border-radius:16px;border:1px solid var(--border);width:100%;aspect-ratio:4/5;object-fit:cover}
.about-grid.flip .about-img{order:2}
.about-block h2{font-size:clamp(24px,3vw,34px)}
.about-block p{margin-top:16px;color:var(--muted)}
/* contact */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;margin-top:56px}
.info-card{display:flex;gap:16px;align-items:flex-start;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:16px}
.info-card .ico{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:12px;color:var(--primary);font-size:18px}
.info-card h4{font-size:12px;text-transform:uppercase;letter-spacing:.2em;color:var(--muted)}
.info-card p{margin-top:4px;font-size:14px}
.form{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:32px}
.form h3{font-size:22px}
.form p{margin-top:8px;color:var(--muted);font-size:14px}
.field{margin-top:20px}
.field label{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);margin-bottom:8px}
.field input,.field textarea{width:100%;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px;color:var(--fg);font-family:inherit;font-size:14px}
.field textarea{min-height:120px;resize:vertical}
/* footer */
footer{border-top:1px solid var(--border);background:#111;padding:64px 0 32px}
.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;gap:40px}
.foot-grid h4{font-size:12px;text-transform:uppercase;letter-spacing:.2em;color:var(--muted);margin-bottom:16px}
.foot-grid a,.foot-grid p{color:var(--muted);font-size:14px;display:block;margin-bottom:10px}
.foot-grid a:hover{color:var(--fg)}
.socials{display:flex;gap:10px;margin-top:16px}
.socials a{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%;font-size:13px}
.socials a:hover{border-color:var(--primary);color:var(--primary)}
.cr-line{margin-top:48px;padding-top:24px;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;color:var(--muted);font-size:12px}
/* wa float */
.wa{position:fixed;right:20px;bottom:20px;z-index:60;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
/* reveal */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
/* mobile */
@media(max-width:900px){
.collections,.grid,.partners{grid-template-columns:1fr}
.about-grid,.contact-grid{grid-template-columns:1fr}
.foot-grid{grid-template-columns:1fr 1fr}
.nav-links{position:fixed;inset:72px 0 auto;background:#111;flex-direction:column;padding:24px;gap:20px;transform:translateY(-130%);transition:transform .3s}
.nav-links.open{transform:none}
.burger{display:block}
.about-grid.flip .about-img{order:0}
}
</style>
</head>
<body>
<!-- NAV -->
<nav>
  <div class="wrap nav-inner">
    <a href="#home" class="brand"><img src="${logo}" alt="ASTOH"/><span>ASTOH</span></a>
    <div class="nav-links" id="navLinks">
      <a href="#about" data-i18n="nav.about">About Us</a>
      <a href="#collections" data-i18n="nav.countertops">Countertops</a>
      <a href="#products" data-i18n="nav.products">Products</a>
      <a href="#contact" data-i18n="nav.contact">Contact</a>
      <button class="lang-btn" id="langBtn">ع</button>
    </div>
    <button class="burger" id="burger" aria-label="menu">☰</button>
  </div>
</nav>

<!-- HERO -->
<header class="hero" id="home">
  <img class="hero-bg" src="${heroImg}" alt=""/>
  <div class="wrap hero-content">
    <h1><span id="typeTarget"></span><span class="cursor"></span></h1>
    <p class="hero-sub" data-i18n="home.heroSubtitle">Ranked among the best stone manufacturers in the world. Premium countertops, vanities and slabs crafted in Dammam since 2015.</p>
    <div class="hero-ctas">
      <a class="btn btn-primary" href="#collections" data-i18n="home.explore">Explore Products</a>
      <a class="btn btn-ghost" href="#about" data-i18n="home.aboutCta">About ASTOH</a>
    </div>
  </div>
  <a class="scroll-down" href="#collections">↓</a>
</header>

<!-- COLLECTIONS -->
<section id="collections">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow" data-i18n="home.categoriesTitle">Our Collections</p>
      <h2 data-i18n="home.categoriesSubtitle">Surfaces engineered for the world's most discerning spaces</h2>
    </div>
    <div class="collections">
      ${COLLECTIONS.map(
        (c, i) => `<a class="col-card reveal" href="${c.href}" style="transition-delay:${i * 0.1}s">
        <img src="${collectionImages[c.image]}" alt=""/>
        <div class="col-info"><h3 data-i18n="home.${c.titleKey}">${en.home[c.titleKey]}</h3><p data-i18n="home.${c.descKey}">${en.home[c.descKey]}</p></div>
      </a>`,
      ).join("")}
    </div>
  </div>
</section>

<!-- FEATURED -->
<section id="featured" style="background:var(--bg2)">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow" data-i18n="home.featuredTitle">Signature Collections</p>
      <h2 data-i18n="home.featuredSubtitle">A curated selection of our most sought-after stones</h2>
    </div>
    <div class="grid">
      ${FEATURED.map(
        (slug, i) => `<div class="card reveal" style="transition-delay:${(i % 3) * 0.08}s">
        <img src="${productImages[slug]}" alt="" loading="lazy"/>
        <div class="card-body"><h3 data-i18n="products.${slugToKey[slug]}.name">${en.products[slugToKey[slug]].name}</h3><p data-i18n="products.${slugToKey[slug]}.description">${en.products[slugToKey[slug]].description}</p></div>
      </div>`,
      ).join("")}
    </div>
  </div>
</section>

<!-- WHY -->
<section>
  <div class="wrap about-grid">
    <div class="about-img reveal"><img src="${aboutImages.why}" alt=""/></div>
    <div class="about-block reveal">
      <p class="eyebrow" data-i18n="home.whyTitle">Why ASTOH?</p>
      <h2 data-i18n="home.whyText">Founded in 2015 by the Gulf Power Marine Company, ASTOH has shown an impressive ability to do what others said it could not.</h2>
      <div class="stats">
        <div class="stat"><b data-i18n="home.statSinceValue">2015</b><span data-i18n="home.statSince">Founded</span></div>
        <div class="stat"><b data-i18n="home.statCitiesValue">2</b><span data-i18n="home.statCities">Cities</span></div>
        <div class="stat"><b data-i18n="home.statWorkforceValue">50+</b><span data-i18n="home.statWorkforce">Talented team</span></div>
      </div>
    </div>
  </div>
</section>

<!-- PARTNERS -->
<section id="partners" style="background:var(--bg2)">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow" data-i18n="home.partnersEyebrow">Partner Brands</p>
      <h2 data-i18n="home.partnersTitle">Distributing the world's leading surfaces</h2>
      <p data-i18n="home.partnersSubtitle">ASTOH works with the most respected engineered-surface manufacturers in the world.</p>
    </div>
    <div class="partners">
      <div class="partner silestone reveal"><h3 data-i18n="home.silestoneName">Silestone®</h3><p data-i18n="home.silestoneDesc">Quartz &amp; mineral surfaces</p></div>
      <div class="partner dekton reveal"><h3 data-i18n="home.dektonName">Dekton®</h3><p data-i18n="home.dektonDesc">Ultra-compact architectural surfaces</p></div>
      <div class="partner laminam reveal"><h3 data-i18n="home.laminamName">Laminam®</h3><p data-i18n="home.laminamDesc">Large-format porcelain slabs</p></div>
    </div>
  </div>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-block reveal">
        <p class="eyebrow" data-i18n="about.heroBadge">Our Story</p>
        <h2 data-i18n="about.heroTitle">About ASTOH</h2>
        <p data-i18n="about.found">Founded in 2015 by the Gulf Power Marine Company...</p>
      </div>
      <div class="about-img reveal"><img src="${aboutImages.vision}" alt=""/></div>
    </div>
    <div class="about-grid" style="margin-top:64px">
      <div class="about-img reveal"><img src="${aboutImages.focus}" alt=""/></div>
      <div class="about-block reveal">
        <p class="eyebrow" data-i18n="about.vision">Vision</p>
        <h2 data-i18n="about.visionDescription">With all of the accomplishments...</h2>
      </div>
    </div>
  </div>
</section>

<!-- ALL PRODUCTS -->
<section id="products" style="background:var(--bg2)">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow" data-i18n="nav.products">Products</p>
      <h2 data-i18n="home.featuredSubtitle">A curated selection of our most sought-after stones</h2>
    </div>
    <div class="grid">
      ${PRODUCTS.map(
        (p, i) => `<div class="card reveal" style="transition-delay:${(i % 3) * 0.06}s">
        <img src="${productImages[p.slug]}" alt="" loading="lazy"/>
        <div class="card-body"><h3 data-i18n="products.${p.nameKey}.name">${en.products[p.nameKey].name}</h3><p data-i18n="products.${p.nameKey}.description">${en.products[p.nameKey].description}</p></div>
      </div>`,
      ).join("")}
    </div>
  </div>
</section>

<!-- CONTACT -->
<section id="contact">
  <div class="wrap">
    <div class="sec-head reveal">
      <p class="eyebrow" data-i18n="contact.heroBadge">Get in Touch</p>
      <h2 data-i18n="contact.heroTitle">Contact ASTOH</h2>
      <p data-i18n="contact.heroSubtitle">Have questions about our stone products or services? Our team is ready to help.</p>
    </div>
    <div class="contact-grid">
      <div>
        <div class="info-card reveal"><div class="ico">✆</div><div><h4 data-i18n="contact.phone">Phone</h4><p>${SITE.phoneDisplay}</p></div></div>
        <div class="info-card reveal"><div class="ico">@</div><div><h4 data-i18n="contact.email">E-mail</h4><p>${SITE.email}</p></div></div>
        <div class="info-card reveal"><div class="ico">⌖</div><div><h4 data-i18n="contact.location">Location</h4><p data-i18n="contact.office">Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia</p></div></div>
        <div class="info-card reveal"><div class="ico">◷</div><div><h4 data-i18n="contact.businessHours">Business Hours</h4><p data-i18n="contact.days">Sunday – Thursday</p><p data-i18n="contact.hours">8:00 am – 5:00 pm</p><p data-i18n="contact.closed">Closed Friday &amp; Saturday</p></div></div>
      </div>
      <form class="form reveal" id="contactForm">
        <h3 data-i18n="contact.formTitle">Send us a message</h3>
        <p data-i18n="contact.formSubtitle">Tell us about your project and we'll get back to you shortly.</p>
        <div class="field"><label data-i18n="contact.formName">Full name</label><input type="text" id="fName" required/></div>
        <div class="field"><label data-i18n="contact.formPhone">Phone number</label><input type="tel" id="fPhone" required/></div>
        <div class="field"><label data-i18n="contact.formMessage">Your message</label><textarea id="fMsg" required></textarea></div>
        <button class="btn btn-primary" type="submit" style="margin-top:24px" data-i18n="contact.formSubmit">Send via WhatsApp</button>
      </form>
    </div>
  </div>
</section>

<!-- CTA band -->
<section style="padding:0;border-top:1px solid var(--border)">
  <div class="wrap" style="padding:80px 24px;text-align:center">
    <div class="reveal">
      <h2 data-i18n="home.ctaTitle">Ready to shape your space with natural stone?</h2>
      <p style="margin:16px auto 0;max-width:560px;color:var(--muted)" data-i18n="home.ctaSubtitle">Reach out to our team for quotes, samples and tailored solutions.</p>
      <a class="btn btn-primary" href="#contact" style="margin-top:36px" data-i18n="home.ctaButton">Talk to us</a>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="brand"><img src="${logo}" alt=""/><span>ASTOH</span></div>
        <p style="margin-top:16px" data-i18n="footer.tagline">A premium stone manufacturer in Saudi Arabia, crafting countertops and vanities of unmatched quality since 2015.</p>
        <div class="socials">
          <a href="${SITE.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
          <a href="${SITE.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
          <a href="${SITE.socials.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">TT</a>
          <a href="${SITE.socials.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a>
        </div>
      </div>
      <div>
        <h4 data-i18n="footer.company">Company</h4>
        <a href="#about" data-i18n="footer.aboutUs">About us</a>
        <a href="#products" data-i18n="footer.product">Products</a>
        <a href="#contact" data-i18n="nav.contact">Contact</a>
      </div>
      <div>
        <h4 data-i18n="footer.location">Location</h4>
        <p data-i18n="footer.dammam">Dammam: Al-Awjam Industrial Area, Qatif</p>
        <p data-i18n="contact.office">Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia</p>
      </div>
      <div>
        <h4 data-i18n="footer.businessHours">Business Hours</h4>
        <p data-i18n="footer.days">Sunday – Thursday</p>
        <p data-i18n="footer.hours">8:00 am – 5:00 pm</p>
        <p data-i18n="footer.closed">Closed Friday &amp; Saturday</p>
        <p style="margin-top:12px" data-i18n="footer.email">Sales@gpmstone.com</p>
      </div>
    </div>
    <div class="cr-line">
      <span>© ${new Date().getFullYear()} <span data-i18n="footer.companyName">Astoh Industry Company</span>. <span data-i18n="footer.rights">All rights reserved.</span></span>
      <span data-i18n="footer.crnLabel">CRN: 2051055844</span>
    </div>
  </div>
</footer>

<a class="wa" href="${SITE.socials.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">✆</a>

<script>
const EN=${i18nEn};
const AR=${i18nAr};
const PRODUCTS=${productsJson};
const FEATURED=${featuredJson};
const TARGET="https://wa.me/${SITE.whatsapp}";

function getWords(t){return t.home.heroWords||["ASTOH","Sculpted by nature","Perfected by stone","Since 2015"];}

/* Typewriter */
const typeTarget=document.getElementById("typeTarget");
let twTimer=null;
function startTypewriter(words){
  clearInterval(twTimer);
  let wordIndex=0,charIndex=0,deleting=false;
  typeTarget.textContent="";
  twTimer=setInterval(()=>{
    const current=words[wordIndex]||"";
    const target=deleting?charIndex-1:charIndex+1;
    typeTarget.textContent=current.slice(0,target);
    if(!deleting&&target===current.length){deleting=true;return;}
    if(deleting&&target===0){deleting=false;wordIndex=(wordIndex+1)%words.length;charIndex=0;return;}
    charIndex=target;
  },deleting?35:75);
}

/* Language */
let lang="en";
function setLang(l){
  lang=l;
  document.documentElement.lang=l;
  document.documentElement.dir=l==="ar"?"rtl":"ltr";
  document.body.classList.toggle("ar",l==="ar");
  const t=l==="ar"?AR:EN;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    const val=key.split(".").reduce((o,k)=>o&&o[k],t);
    if(val!=null)el.textContent=val;
  });
  document.getElementById("langBtn").textContent=l==="ar"?"EN":"ع";
  startTypewriter(getWords(t));
}
document.getElementById("langBtn").addEventListener("click",()=>setLang(lang==="en"?"ar":"en"));

/* Mobile nav */
const burger=document.getElementById("burger");
const navLinks=document.getElementById("navLinks");
burger.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

/* Scroll reveal */
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
},{threshold:0.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* WhatsApp form */
document.getElementById("contactForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  const t=lang==="ar"?AR:EN;
  const name=document.getElementById("fName").value.trim();
  const phone=document.getElementById("fPhone").value.trim();
  const msg=document.getElementById("fMsg").value.trim();
  const body=\`\${t.contact.formName}: \${name}
\${t.contact.formPhone}: \${phone}

\${msg}\`;
  window.open(\`\${TARGET}?text=\${encodeURIComponent(body)}\`,"_blank");
});

setLang("en");
</script>
</body>
</html>`;

await mkdir(dirname(outFile), { recursive: true });
await writeFile(outFile, html, "utf8");
console.log(`Wrote ${outFile} (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
