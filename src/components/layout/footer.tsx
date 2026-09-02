import { getTranslations } from "next-intl/server";
import { ArrowUp } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/icons";

const socials = [
  { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
  { href: site.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
];

export async function Footer() {
  const t = await getTranslations("footer");

  const productLinks = [
    { href: "/products", label: t("products") },
    { href: "/collections", label: t("collections") },
    { href: "/effects", label: t("effects") },
    { href: "/applications", label: t("applications") },
    { href: "/sizes-and-thickness", label: t("sizesThickness") },
    { href: "/cleaning-and-maintenance", label: t("cleaning") },
  ];

  const companyLinks = [
    { href: "/about", label: t("aboutUs") },
    { href: "/locations-and-showrooms", label: t("locations") },
    { href: "/certifications", label: t("certifications") },
    { href: "/sustainability", label: t("sustainability") },
    { href: "/work-with-us", label: t("workWithUs") },
  ];

  const supportLinks = [
    { href: "/news", label: t("news") },
    { href: "/faq", label: t("faq") },
    { href: "/contact-us", label: t("contactUs") },
    { href: "/technical-documentation", label: t("technicalDocs") },
  ];

  return (
    <footer className="band-slate">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-heading text-2xl font-semibold tracking-[0.22em] uppercase">
              Astoh
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("tagline")}
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground/80">
              {t("laminam")}
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/25 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="l-label text-muted-foreground">{t("product")}</h4>
            <ul className="mt-6 space-y-3.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="l-label text-muted-foreground">{t("company")}</h4>
            <ul className="mt-6 space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="l-label text-muted-foreground">{t("support")}</h4>
            <ul className="mt-6 space-y-3.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3.5">
              {site.cities.map((city) => (
                <li key={city}>
                  <span className="text-sm text-muted-foreground">
                    {t(city)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="l-label text-muted-foreground">{t("contactUs")}</h4>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">
                <p className="text-sm text-muted-foreground">{t("days")}</p>
                <p className="text-sm text-muted-foreground">{t("hours")}</p>
                <p className="mt-1 text-sm text-muted-foreground/70">
                  {t("closed")}
                </p>
              </li>
              <li className="pt-2">
                <a
                  href="#top"
                  className="group inline-flex items-center gap-2 text-sm text-primary"
                >
                  <span className="l-label border-b border-primary/40 pb-0.5 transition-colors group-hover:border-primary">
                    {t("backToTop")}
                  </span>
                  <ArrowUp className="size-3.5 rtl:-scale-x-100" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>{t("crnLabel")}</p>
          <p>
            © {new Date().getFullYear()} {t("companyName")} · {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
