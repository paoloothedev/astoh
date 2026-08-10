#!/usr/bin/env node
import ExcelJS from "exceljs";
const { Workbook } = ExcelJS;

const FINISHES = ["Matt", "Polished", "Soft", "Polished / Matt", "Polished / Soft"];
const YES_NO = ["Yes", "No"];
const CMS_OPTIONS = ["Yes", "No"];
const PLATFORMS = [
  "Sanity (headless, recommended)",
  "Strapi (headless)",
  "Payload (headless)",
  "Contentful (headless)",
  "WordPress (traditional + headless)",
  "Decap/Netlify CMS (git-based, free)",
  "Not sure — recommend for us",
];

const BRAND = { fg: "FF111111", text: "FFFFFFFF", accent: "FFC9A227" };
const HEADER_FILL = { type: "pattern", pattern: "solid", fgColor: { argb: BRAND.fg } };
const THIN = { style: "thin", color: { argb: "FFE5E5E5" } };

const wb = new Workbook();
wb.creator = "ASTOH dev";
wb.created = new Date();

function colLetter(n) {
  let s = "";
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function styleHeader(ws, columns, headerRow) {
  ws.getRow(headerRow).eachCell((cell) => {
    cell.fill = HEADER_FILL;
    cell.font = { bold: true, color: { argb: BRAND.text }, size: 11 };
    cell.alignment = { vertical: "middle", horizontal: "left", wrapText: true };
    cell.border = { top: THIN, bottom: THIN, left: THIN, right: THIN };
  });
  ws.getRow(headerRow).height = 30;
}

/**
 * Generic content sheet.
 * columns: [{ key, header, width, wrap?, dropdown? }]
 * rows:    array of objects keyed by columns[].key
 * dropdownCols: array of { key, options } — applies list validation to that column across data rows
 */
function contentSheet(sheetName, sheetNote, columns, rows, dropdownCols = []) {
  const ws = wb.addWorksheet(sheetName);
  ws.columns = columns.map((c) => ({ header: c.header, key: c.key, width: c.width }));

  // Title row
  ws.insertRow(1, [sheetName]);
  ws.mergeCells(1, 1, 1, columns.length);
  const title = ws.getCell(1, 1);
  title.value = sheetName;
  title.font = { bold: true, size: 14, color: { argb: BRAND.fg } };
  title.alignment = { vertical: "middle" };
  ws.getRow(1).height = 24;

  // Header row (row 2)
  const headerRow = 2;
  styleHeader(ws, columns, headerRow);

  // Data rows
  rows.forEach((r, i) => {
    const row = ws.getRow(headerRow + 1 + i);
    columns.forEach((c) => {
      const cell = row.getCell(c.key);
      cell.value = r[c.key] ?? "";
      cell.alignment = {
        vertical: "top",
        horizontal: c.align === "center" ? "center" : "left",
        wrapText: c.wrap !== false,
      };
      cell.border = { top: THIN, bottom: THIN, left: THIN, right: THIN };
      if (c.fill && r[c.key]) {
        cell.fill = c.fill;
        cell.font = { bold: true };
      }
    });
  });

  const dataStart = headerRow + 1;
  const dataEnd = Math.max(dataStart, headerRow + rows.length);

  for (const d of dropdownCols) {
    const idx = columns.findIndex((c) => c.key === d.key) + 1;
    if (!idx) continue;
    const range = `${colLetter(idx)}${dataStart}:${colLetter(idx)}${dataEnd}`;
    ws.dataValidations.add(range, {
      type: "list",
      allowBlank: true,
      formulae: [`"${d.options.join(",")}"`],
    });
  }

  // Note row under table
  if (sheetNote) {
    const nr = dataEnd + 2;
    ws.mergeCells(nr, 1, nr, columns.length);
    const note = ws.getCell(nr, 1);
    note.value = sheetNote;
    note.font = { italic: true, color: { argb: "FF888888" }, size: 10 };
    note.alignment = { wrapText: true, vertical: "top" };
    ws.getRow(nr).height = 45;
  }

  ws.views = [{ state: "frozen", ySplit: headerRow, xSplit: 1 }];
  return ws;
}

/* ============================ 0. READ ME + CMS CHOICE ============================ */
const readme = wb.addWorksheet("0. READ ME + CMS");
readme.columns = [
  { header: "#", key: "n", width: 6 },
  { header: "Item", key: "item", width: 42 },
  { header: "Your answer / instructions", key: "answer", width: 90 },
  { header: "Notes for you", key: "notes", width: 60 },
];

readme.insertRow(1, ["ASTOH — Website Content + CMS Questionnaire"]);
readme.mergeCells(1, 1, 1, 4);
readme.getCell(1, 1).font = { bold: true, size: 16, color: { argb: BRAND.fg } };
readme.getRow(1).height = 30;

readme.insertRow(2, [""]);
readme.mergeCells(2, 1, 2, 4);

const readmeHeader = 3;
readme.getRow(readmeHeader).values = ["#", "Item", "Your answer / instructions", "Notes for you"];
styleHeader(readme, readme.columns, readmeHeader);

const readmeRows = [
  { n: "", item: "How to use this workbook", answer: "Every tab below is one area of the website (Home, About, Products, etc.). Fill in the English and Arabic columns for every field. Columns marked 'In CMS?' tell us which content you want to edit yourself later through the CMS — put Yes for anything you want to change without a developer.", notes: "You don't need to fill everything at once. Green header tabs = content. This tab is just questions about the CMS." },
  { n: "", item: "Which CMS do you want?", answer: "", notes: "Pick from the dropdown → on the right. If unsure, choose 'Not sure — recommend for us' and we'll pick the best fit.", platform: true },
  { n: "", item: "Bilingual editing (English + Arabic in the CMS)", answer: "", notes: "Do you need to edit Arabic AND English content yourself? Our recommendation is Yes." },
  { n: "", item: "Add / remove products yourself", answer: "", notes: "Do you want to add new stone products without a developer?" },
  { n: "", item: "Edit home page sections (hero, stats, partners)", answer: "", notes: "Or should the homepage stay fixed and you only manage products?" },
  { n: "", item: "Manage photos / images", answer: "", notes: "Upload product and about images from the CMS?" },
  { n: "", item: "Blog / news section", answer: "", notes: "Do you plan to publish articles or news? (Site doesn't have a blog yet.)" },
  { n: "", item: "Receive contact form messages by email", answer: "", notes: "We can connect the form to email/WhatsApp — no CMS needed. Still want an inbox in the CMS?" },
  { n: "", item: "Contact person", answer: "", notes: "Who at ASTOH should we send the content for review to?" },
  { n: "", item: "Your recommended approach", answer: "For a bilingual product catalog like ASTOH, we recommend a headless CMS (Sanity or Strapi) connected to the site. You get a nice editing screen, the site stays fast, and translations live side by side. WordPress is heavier and slower for this kind of showcase site.", notes: "" },
];

readmeRows.forEach((r, i) => {
  const row = readme.getRow(readmeHeader + 1 + i);
  row.getCell("n").value = r.n;
  row.getCell("item").value = r.item;
  row.getCell("answer").value = r.answer;
  row.getCell("notes").value = r.notes;
  ["n", "item", "answer", "notes"].forEach((k) => {
    row.getCell(k).alignment = { vertical: "top", wrapText: true };
    row.getCell(k).border = { top: THIN, bottom: THIN, left: THIN, right: THIN };
  });
  row.getCell("item").font = { bold: true };
});

const readmeStart = readmeHeader + 1;
const platformRow = readmeRows.findIndex((r) => r.platform) + readmeStart;
readme.dataValidations.add(`C${platformRow}:C${platformRow}`, {
  type: "list",
  allowBlank: true,
  formulae: [`"${PLATFORMS.join(",")}"`],
});
readme.views = [{ state: "frozen", ySplit: readmeHeader }];

/* ============================ 1. COMPANY INFO ============================ */
contentSheet(
  "1. Company Info",
  "For contact details & social links. If a value stays the same, you can leave it — but confirm each one.",
  [
    { key: "field", header: "Field", width: 34, wrap: false },
    { key: "en", header: "English", width: 44 },
    { key: "ar", header: "Arabic", width: 44 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / example", width: 48 },
  ],
  [
    { field: "Brand name (logo text)", notes: "Currently: ASTOH" },
    { field: "Company legal name", notes: "Currently: Astoh Industry Company" },
    { field: "CRN number", notes: "Currently: 2051055844" },
    { field: "Phone number", notes: "Currently: 00966537555694" },
    { field: "Email", notes: "Currently: Sales@gpmstone.com" },
    { field: "WhatsApp number", notes: "Currently: 966537555694" },
    { field: "Head office address", notes: "Currently: Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia" },
    { field: "City list (footer locations)", notes: "Currently: Jeddah, Dammam, Riyadh" },
    { field: "Facebook URL", notes: "Full link, e.g. https://facebook.com/..." },
    { field: "Instagram URL", notes: "Full link" },
    { field: "TikTok URL", notes: "Full link" },
    { field: "WhatsApp link / handle", notes: "Full link" },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 2. HOME PAGE ============================ */
contentSheet(
  "2. Home Page",
  "The landing page. English and Arabic both required. Example copy (current site) is in the Notes column as guidance.",
  [
    { key: "field", header: "Section / Field", width: 30, wrap: false },
    { key: "en", header: "English", width: 50 },
    { key: "ar", header: "Arabic", width: 50 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current example", width: 55 },
  ],
  [
    { field: "Hero — rotating words", notes: "Typewriter words, one per line. Current: ASTOH / Sculpted by nature / Perfected by stone / Since 2015" },
    { field: "Hero — subtitle", notes: "Current: Ranked among the best stone manufacturers in the world..." },
    { field: "Hero — primary button", notes: "Current: Explore Products" },
    { field: "Hero — secondary button", notes: "Current: About ASTOH" },
    { field: "Collections — section title", notes: "Current: Our Collections" },
    { field: "Collections — subtitle", notes: "Current: Surfaces engineered for the world's most discerning spaces" },
    { field: "Collection — Countertops title", notes: "Current: Countertops" },
    { field: "Collection — Countertops description", notes: "Current: Modern & elegant surfaces for kitchens and bathrooms" },
    { field: "Collection — Vanities title", notes: "Current: Vanities" },
    { field: "Collection — Vanities description", notes: "Current: Statement pieces in premium natural stone" },
    { field: "Collection — Big Slabs title", notes: "Current: Big Slabs" },
    { field: "Collection — Big Slabs description", notes: "Current: Full-size slabs of exquisite natural beauty" },
    { field: "Featured — section title", notes: "Current: Signature Collections" },
    { field: "Featured — subtitle", notes: "Current: A curated selection of our most sought-after stones" },
    { field: "Featured — 'View all' link", notes: "Current: View all" },
    { field: "Why ASTOH — section title", notes: "Current: Why ASTOH?" },
    { field: "Why ASTOH — body text", notes: "Long paragraph. Current: Founded in 2015 by the Gulf Power Marine Company..." },
    { field: "Stats — Founded label", notes: "Current: Founded — value 2015" },
    { field: "Stats — Cities label", notes: "Current: Cities — value 2" },
    { field: "Stats — Workforce label", notes: "Current: Talented team — value 50+" },
    { field: "Partner brands — eyebrow", notes: "Current: Partner Brands" },
    { field: "Partner brands — title", notes: "Current: Distributing the world's leading surfaces" },
    { field: "Partner brands — subtitle", notes: "Current: ASTOH works with the most respected..." },
    { field: "Partner — Silestone name", notes: "Current: Silestone®" },
    { field: "Partner — Silestone description", notes: "Current: Quartz & mineral surfaces" },
    { field: "Partner — Dekton name", notes: "Current: Dekton®" },
    { field: "Partner — Dekton description", notes: "Current: Ultra-compact architectural surfaces" },
    { field: "Partner — Laminam name", notes: "Current: Laminam®" },
    { field: "Partner — Laminam description", notes: "Current: Large-format porcelain slabs" },
    { field: "CTA band — title", notes: "Current: Ready to shape your space with natural stone?" },
    { field: "CTA band — subtitle", notes: "Current: Reach out to our team for quotes, samples..." },
    { field: "CTA band — button", notes: "Current: Talk to us" },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 3. ABOUT PAGE ============================ */
contentSheet(
  "3. About Page",
  "Three blocks: Why / Vision / Focus. Each has an eyebrow label and a long body text.",
  [
    { key: "field", header: "Section / Field", width: 30, wrap: false },
    { key: "en", header: "English", width: 55 },
    { key: "ar", header: "Arabic", width: 55 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current example", width: 55 },
  ],
  [
    { field: "Hero — badge", notes: "Current: Our Story" },
    { field: "Hero — title", notes: "Current: About ASTOH" },
    { field: "Block 1 — eyebrow", notes: "Current: Why ASTOH?" },
    { field: "Block 1 — body text", notes: "Long paragraph about founding. Current: Founded in 2015 by the Gulf Power Marine Company..." },
    { field: "Block 2 — eyebrow", notes: "Current: ASTOH Vision" },
    { field: "Block 2 — body text", notes: "Vision statement paragraph" },
    { field: "Block 3 — eyebrow", notes: "Current: ASTOH Focus" },
    { field: "Block 3 — body text", notes: "Focus statement paragraph" },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 4. PRODUCTS ============================ */
const productRows = [
  ["Sabbia", "sabbia", "matt", "No"],
  ["Statuarietto", "statuarietto", "polished", "Yes"],
  ["NoirDesir", "noir-desir", "polishedMatt", "Yes"],
  ["NeroGreco", "nero-greco", "polishedMatt", "Yes"],
  ["Altissimo", "altissimo", "polishedSoft", "Yes"],
  ["SaharaNoir", "sahara-noir", "polishedMatt", "Yes"],
  ["Venato", "venato", "polishedSoft", "Yes"],
  ["Nero a Spacco", "nero-a-spacco", "matt", "Yes"],
  ["Bianco a Spacco", "bianco-a-spacco", "matt", "Yes"],
  ["Pietra di Savoia Grigia", "pietra-di-savoia-grigia", "matt", "Yes"],
  ["Pietra di Savoia Antracite", "pietra-di-savoia-antracite", "matt", "Yes"],
  ["Michelangelo", "michelangelo", "polishedSoft", "Yes"],
  ["Pietra Grey", "pietra-grey", "polishedMatt", "Yes"],
  ["Bianco Lasa", "bianco-lasa", "polished", "Yes"],
  ["Bianco Assoluto", "bianco-assoluto", "polished", "Yes"],
  ["Diamind Cream", "diamind-cream", "matt", "Yes"],
  ["Cristallo Gold", "cristallo-gold", "soft", "Yes"],
];

const finishLabel = (key) => FINISHES.find((f) => f === key) ?? key;

const products = wb.addWorksheet("4. Products");
products.columns = [
  { header: "#", key: "n", width: 5 },
  { header: "Product", key: "product", width: 24 },
  { header: "Slug (URL)", key: "slug", width: 28, wrap: false },
  { header: "Name (English)", key: "nameEn", width: 24 },
  { header: "Name (Arabic)", key: "nameAr", width: 24 },
  { header: "Description (English)", key: "descEn", width: 60 },
  { header: "Description (Arabic)", key: "descAr", width: 60 },
  { header: "Finish", key: "finish", width: 18, wrap: false, align: "center" },
  { header: "Mitred edge", key: "mitred", width: 14, wrap: false, align: "center" },
  { header: "Image file", key: "image", width: 34, wrap: false },
  { header: "In CMS?", key: "cms", width: 12, wrap: false, align: "center" },
];

products.insertRow(1, ["4. Products — one row per stone. Slug, finish, mitred edge and image path are pre-filled (do not change). Fill in the names and descriptions in English and Arabic, and add any new products in the empty rows below."]);
products.mergeCells(1, 1, 1, products.columns.length);
products.getCell(1, 1).font = { bold: true, size: 12, color: { argb: BRAND.fg } };
products.getCell(1, 1).alignment = { wrapText: true, vertical: "top" };
products.getRow(1).height = 42;

const prodHeader = 2;
styleHeader(products, products.columns, prodHeader);

productRows.forEach(([product, slug, finish, mitred], i) => {
  const row = products.getRow(prodHeader + 1 + i);
  row.getCell("n").value = i + 1;
  row.getCell("product").value = product;
  row.getCell("slug").value = slug;
  row.getCell("finish").value = finishLabel(finish);
  row.getCell("mitred").value = mitred;
  row.getCell("image").value = `/images/products/${slug}.webp`;
  row.eachCell((cell, colNum) => {
    const c = products.columns[colNum - 1];
    cell.alignment = { vertical: "top", wrapText: c.wrap !== false, horizontal: c.align === "center" ? "center" : "left" };
    cell.border = { top: THIN, bottom: THIN, left: THIN, right: THIN };
  });
});

const prodStart = prodHeader + 1;
const prodEnd = prodStart + 24; // 17 existing + extra blank rows
products.dataValidations.add(`H${prodStart}:H${prodEnd}`, { type: "list", allowBlank: true, formulae: [`"${FINISHES.join(",")}"`] });
products.dataValidations.add(`I${prodStart}:I${prodEnd}`, { type: "list", allowBlank: true, formulae: [`"${YES_NO.join(",")}"`] });
products.dataValidations.add(`K${prodStart}:K${prodEnd}`, { type: "list", allowBlank: true, formulae: [`"${CMS_OPTIONS.join(",")}"`] });

products.views = [{ state: "frozen", ySplit: prodHeader, xSplit: 1 }];

/* ============================ 5. PRODUCT PAGE SPECS ============================ */
contentSheet(
  "5. Product Page Specs",
  "These values appear on every single product page (info box + advantages). If they're the same for all products, fill once.",
  [
    { key: "field", header: "Field", width: 30, wrap: false },
    { key: "en", header: "English", width: 40 },
    { key: "ar", header: "Arabic", width: 40 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current value", width: 48 },
  ],
  [
    { field: "Thickness", notes: "Current: 12 mm" },
    { field: "Made in", notes: "Current: Italy" },
    { field: "Dimensions", notes: "Current: 162 × 324 cm" },
    { field: "Mitred edge value", notes: "Current: 4 cm" },
    { field: "Advantage — heat resistant", notes: "Current: Heat resistant" },
    { field: "Advantage — scratch resistant", notes: "Current: Scratch resistant" },
    { field: "Advantage — no stains", notes: "Current: No stains" },
    { field: "Advantage — acid resistant", notes: "Current: Acid resistant" },
    { field: "Note text (site visit)", notes: "Current: After completing the purchase we will contact you to arrange a site visit..." },
    { field: "Request quote button", notes: "Current: Request a quote" },
    { field: "WhatsApp button", notes: "Current: WhatsApp" },
    { field: "Back to products link", notes: "Current: Back to products" },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 6. COUNTERTOPS & VANITIES ============================ */
contentSheet(
  "6. Countertops & Vanities",
  "Hero copy for the two collection listing pages.",
  [
    { key: "field", header: "Page / Field", width: 30, wrap: false },
    { key: "en", header: "English", width: 48 },
    { key: "ar", header: "Arabic", width: 48 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current example", width: 52 },
  ],
  [
    { field: "Countertops — badge", notes: "Current: Countertops" },
    { field: "Countertops — title", notes: "Current: Countertops" },
    { field: "Countertops — subtitle", notes: "Current: Explore ASTOH's range of premium countertops..." },
    { field: "Vanities — badge", notes: "Current: Vanities" },
    { field: "Vanities — title", notes: "Current: Vanities" },
    { field: "Vanities — subtitle", notes: "Current: Distinctive pieces crafted from luxurious natural stone..." },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 7. CONTACT PAGE ============================ */
contentSheet(
  "7. Contact Page",
  "Contact page content. The contact form submits straight to WhatsApp/email — no CMS needed for that.",
  [
    { key: "field", header: "Section / Field", width: 30, wrap: false },
    { key: "en", header: "English", width: 48 },
    { key: "ar", header: "Arabic", width: 48 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current example", width: 52 },
  ],
  [
    { field: "Hero — badge", notes: "Current: Get in Touch" },
    { field: "Hero — title", notes: "Current: Contact ASTOH" },
    { field: "Hero — subtitle", notes: "Current: Have questions about our stone products or services?..." },
    { field: "Head office address", notes: "Current: Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia" },
    { field: "Branch — Dammam", notes: "Current: Al-Awjam Industrial Area, Qatif" },
    { field: "Branch — Riyadh", notes: "Current: Riyadh (details to confirm)" },
    { field: "Business hours — days", notes: "Current: Sunday – Thursday" },
    { field: "Business hours — hours", notes: "Current: 8:00 am – 5:00 pm" },
    { field: "Business hours — closed note", notes: "Current: Closed Friday & Saturday" },
    { field: "Form — title", notes: "Current: Send us a message" },
    { field: "Form — subtitle", notes: "Current: Tell us about your project..." },
    { field: "Form — name label", notes: "Current: Full name" },
    { field: "Form — phone label", notes: "Current: Phone number" },
    { field: "Form — email label", notes: "Current: E-mail" },
    { field: "Form — message label", notes: "Current: Your message" },
    { field: "Form — submit button", notes: "Current: Send via WhatsApp" },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

/* ============================ 8. FOOTER & SEO ============================ */
contentSheet(
  "8. Footer & SEO",
  "Footer text plus the search-engine (Google) titles and descriptions for every page. SEO field max ~60 (title) / ~155 (description) characters.",
  [
    { key: "field", header: "Field", width: 34, wrap: false },
    { key: "en", header: "English", width: 50 },
    { key: "ar", header: "Arabic", width: 50 },
    { key: "cms", header: "In CMS?", width: 12, wrap: false, align: "center" },
    { key: "notes", header: "Notes / current example", width: 50 },
  ],
  [
    { field: "Footer — tagline", notes: "Current: A premium stone manufacturer in Saudi Arabia, crafting countertops and vanities..." },
    { field: "Footer — business hours", notes: "Sunday – Thursday, 8:00 am – 5:00 pm, Closed Fri & Sat" },
    { field: "Footer — 'About us' link label", notes: "Current: About us" },
    { field: "Footer — 'Products' link label", notes: "Current: Products" },
    { field: "Footer — copyright text", notes: "Current: © 2026 Astoh Industry Company · All rights reserved." },
    { field: "SEO — Home title", notes: "Current: ASTOH | Premium Stone Manufacturer" },
    { field: "SEO — Home description", notes: "Current: ASTOH is a leading stone manufacturer in Saudi Arabia..." },
    { field: "SEO — Countertops title", notes: "Current: Countertops" },
    { field: "SEO — Countertops description", notes: "Current: Explore ASTOH's range of premium countertops..." },
    { field: "SEO — Vanities title", notes: "Current: Vanities" },
    { field: "SEO — Vanities description", notes: "Current: Distinctive stone vanities crafted from luxurious natural stone." },
    { field: "SEO — About title", notes: "Current: About Us" },
    { field: "SEO — About description", notes: "Current: Founded in 2015, ASTOH is ranked among the best stone manufacturers..." },
    { field: "SEO — Contact title", notes: "Current: Contact" },
    { field: "SEO — Contact description", notes: "Current: Get in touch with ASTOH for support, pricing or custom stone solutions." },
  ],
  [
    { key: "cms", options: CMS_OPTIONS },
  ],
);

const outPath = new URL("../ASTOH-content-template.xlsx", import.meta.url).pathname;
await wb.xlsx.writeFile(outPath);
console.log(`Workbook written: ${outPath}`);
console.log("Sheets:", wb.worksheets.map((s) => s.name).join(" | "));
