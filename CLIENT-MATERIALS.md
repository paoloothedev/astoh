# ASTOH — Client Materials Request

We are rebuilding the ASTOH site as a full multi-page site (dark theme,
EN/AR) covering the same page types as the Laminam reference. The site is
fully built and data-driven — every page works today with **placeholder
imagery and copy**. To make it production-ready we need the following
**media and content from the client**. "Required" items block a polished
launch; "nice-to-have" are upgrades to existing generic placeholders.

---

## 1. Brand video (REQUIRED — home "Surfaces inspired by nature" section)

A short looping brand/product video used in a parallax frame on the home
page (right side of the text block).

| Spec | Value |
|---|---|
| Format | MP4 (H.264) preferred |
| Aspect ratio | Portrait `3:4` (e.g. 1080×1440) or a square/vertical crop |
| Length | 10–30 seconds, seamless loop |
| File size | Under ~20 MB ideally |
| Content ideas | Slab close-ups, water/marble texture, production at the factory, studio lifestyle |

**Fallback:** a still poster image in the same frame.
Drop at `public/videos/brand.mp4` (+ `public/videos/brand-poster.webp`).

---

## 2. Home hero cover slides (REQUIRED — 4 to 5 images)

Full-screen background slides for the top cover slider. Each slide has a
short CTA label.

| # | Suggested content | Aspect |
|---|---|---|
| 1 | Kitchen worktop / countertop hero | 16:9 desktop, 9:16 mobile crop ok |
| 2 | Vanity / bathroom surface hero | 16:9 |
| 3 | Big slab / large-format hero | 16:9 |
| 4 | Showroom / factory lifestyle | 16:9 |
| 5 (optional) | Seasonal/campaign visual | 16:9 |

Drop at `public/images/home/*.webp`.

---

## 3. Page hero images (REQUIRED — one per index + detail page)

Every content page uses a `PageHero`; most index pages reuse a generic hero
or a product image today. We need a **distinct hero image per page family**:

| Page | Current placeholder | Needs |
|---|---|---|
| Products index | — | 1 hero image |
| Collections index + each collection (4) | product image | 5 images (4 detail heroes optional) |
| Applications index + each application (6) | home/about images | 7 images |
| Effects index + each effect (7) | product image | 8 images |
| Projects index | — | 1 hero image |
| News index | — | 1 hero image |
| Locations & showrooms | — | 1 hero image (or 3, one per city) |
| FAQ | — | 1 hero image (optional) |
| Contact us | — | 1 hero image (optional) |
| Work with us | — | 1 hero image |
| Certifications | — | 1 hero image |
| Sustainability | — | 1 hero image |
| Sizes & thickness | — | 1 hero image |
| Cleaning & maintenance | — | 1 hero image |
| Technical documentation | — | 1 hero image |
| Services (architects / stonemasons / interior designers) | — | 3 hero images |

`PageHero` supports a full-bleed image variant (used by collection,
application, and effect detail pages), so wide 16:9 shots work best.

---

## 4. High-resolution section images (nice-to-have upgrades)

Sections currently reuse `public/images/home/*.webp` and product photos:

| Section | Image(s) needed | Aspect |
|---|---|---|
| Home two-image block (`image-double`) | 2 lifestyle/product shots (large + small, staggered) | 3:4 |
| Home carousel service cards | 1 per service (consulting, fabrication, delivery/install) | 3:2 |
| Home "why" / about images | 3 (why, vision, focus) | 3:4 |
| Frame cards (home) | 3 (worktops, products, collections) | 3:4 |

---

## 5. Applications (REQUIRED — data + imagery)

We built 6 application pages with placeholder copy:

`kitchen-worktops` (countertops), `flooring` (vanities), `wall-cladding`,
`exterior-facade-cladding`, `balcony-railing-covers`, `furnishing-elements`.

For each, the client should provide:
- Real descriptive copy (EN + AR) — currently placeholder
- 1–2 application photos (interior/architecture shots)
- 1+ product slugs this application uses (we link real product surfaces)

---

## 6. Collections & effects copy (REQUIRED)

- **Collections** (marmi, neri, pietre, calce): real description copy (EN+AR)
  and a hero/lifestyle image per collection.
- **Effects** (marble, solid-color, stone, texture, wood, metal, concrete):
  real description copy (EN+AR). **Wood, metal, concrete are empty states
  today** (no product surfaces assigned) — needs a product slug list or
  removal.
- **Products** (17): product pages work from `src/lib/products.ts`; each
  needs a high-res surface photo (we have 17 webp placeholders) and any
  technical spec data (thickness, dimensions, finishing).

---

## 7. Projects (REQUIRED — data + imagery)

We built a `projects` page (6 placeholder projects). The client should
provide real project data — each with:
- Title (EN + AR)
- Category (e.g. residential, hospitality, commercial)
- Location
- 1 image (3:4 or 16:9)

---

## 8. News content (REQUIRED — text + imagery)

We built a full `news` index + 8 article detail pages with placeholder
articles. The client should provide real news items — each with:
- Title (EN + AR)
- Category / tag (e.g. News, Product, Project, Event)
- Date
- Intro + body paragraphs (EN + AR)
- Image (1:1 for the index grid)

**While waiting:** placeholder "Coming soon" articles are live.

---

## 9. Downloads (REQUIRED — PDFs)

The technical-documentation page lists 4 downloads with placeholder links:
technical guide, installation guide, care & maintenance, fabrication guide.
Provide real PDF files or remove the entries.

---

## 10. Brand assets (already in repo — just confirming)

We have these from `src/lib/site.ts` and `public/images/`:
- Logo monogram + wordmark ("ASTOH")
- 17 product photos in `public/images/products/`
- About images (`why`, `vision`, `focus`)
- Contact info, WhatsApp number, social links

No action needed unless the client wants updated versions.

---

## Handoff

Drop files into these folders (or send them and I'll place them):

```
public/videos/       ← brand video + poster
public/images/home/  ← hero slides, lifestyle, frame cards
public/images/products/     ← hi-res product surfaces
public/images/collections/  ← collection heroes/lifestyle
public/images/effects/      ← effect heroes/lifestyle
public/images/applications/ ← application photos
public/images/projects/     ← project photos
public/images/news/   ← news thumbnails (1:1)
public/images/services/     ← services heroes
public/downloads/     ← technical PDFs
```

Then tell me the filenames — I'll wire everything into `src/lib/*.ts`.
