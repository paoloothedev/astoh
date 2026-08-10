export const site = {
  name: "ASTOH",
  companyName: "Astoh Industry Company",
  crn: "2051055844",
  phone: "00966537555694",
  phoneDisplay: "00966 53 755 5694",
  email: "Sales@gpmstone.com",
  whatsapp: "966537555694",
  address: "Zou Alnoren Building (1), Office 301 — Jeddah, Al-Ashrafia",
  cities: ["jeddah", "dammam", "riyadh"],
  socials: {
    facebook: "https://www.facebook.com/share/auKdJL8FWEnyEuLf/?mibextid=hu50Ix",
    instagram:
      "https://www.instagram.com/_u/astoh_/?fbclid=IwAR1DEvGrB1Nk77Lq2N3BervlQ5b4NmzOE4zWJtslPpWgT3FRsqmKZwbpEds",
    whatsapp: "https://wa.me/966537555694",
    tiktok: "https://www.tiktok.com/@astoh_?_t=8k0a7IHfejp&_r=1",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
