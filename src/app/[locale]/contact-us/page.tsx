import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
  Share2,
} from "lucide-react";

import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/contact-form";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("contact"),
    description: t("contactDescription"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  const infoCards = [
    {
      icon: Phone,
      title: t("phone"),
      lines: [site.phoneDisplay],
      href: `tel:${site.phone}`,
    },
    {
      icon: Mail,
      title: t("email"),
      lines: [site.email],
      href: `mailto:${site.email}`,
    },
    {
      icon: Building2,
      title: t("headOffice"),
      lines: [t("office")],
    },
    {
      icon: MapPin,
      title: t("branches"),
      lines: [t("dammam"), t("riyadh")],
    },
    {
      icon: Clock,
      title: t("businessHours"),
      lines: [t("days"), t("hours"), t("closed")],
    },
  ];

  const socials = [
    { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.socials.whatsapp, label: "WhatsApp", Icon: WhatsAppIcon },
    { href: site.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
  ];

  return (
    <>
      <Hero
        title={t("heroTitle")}
        titleCol="l-col-sm-8"
        upper
        intro={t("heroSubtitle")}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
          {/* Info */}
          <div className="space-y-3">
            {infoCards.map(({ icon: Icon, title, lines, href }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="flex gap-5 border-b border-border/40 py-5">
                  <div className="flex size-11 shrink-0 items-center justify-center border border-primary/30 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h3 className="l-label text-muted-foreground">{title}</h3>
                    <div className="mt-2 space-y-1">
                      {lines.map((line) =>
                        href ? (
                          <a
                            key={line}
                            href={href}
                            className="block break-words text-sm text-foreground transition-colors hover:text-primary"
                          >
                            {line}
                          </a>
                        ) : (
                          <p
                            key={line}
                            className="block break-words text-sm text-muted-foreground"
                          >
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.35}>
              <div className="flex items-center gap-5 py-5">
                <div className="flex size-11 shrink-0 items-center justify-center border border-primary/30 text-primary">
                  <Share2 className="size-5" aria-hidden />
                </div>
                <div>
                  <h3 className="l-label text-muted-foreground">{t("followUs")}</h3>
                  <div className="mt-3 flex items-center gap-3">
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
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="border border-border/60 bg-card/40 p-6 sm:p-10">
              <h2 className="l-display-4 font-heading font-medium">
                {t("formTitle")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("formSubtitle")}
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
