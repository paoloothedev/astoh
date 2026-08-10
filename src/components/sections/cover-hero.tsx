"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Thumbs } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/thumbs";

import { CtaButton } from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

export type CoverSlide = {
  image: string;
  alt: string;
  cta?: { label: string; href: string };
};

export function CoverHero({
  slides,
  words,
  eyebrow,
  subtitle,
}: {
  slides: CoverSlide[];
  words: string[];
  eyebrow?: string;
  subtitle?: string;
}) {
  const locale = useLocale();
  const [thumbs, setThumbs] = useState<SwiperClass | null>(null);
  const [active, setActive] = useState(0);

  const claim = words[active % words.length] ?? "";

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Full-bleed slider */}
      <div className="absolute inset-0 h-full w-full">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Thumbs]}
          dir={locale === "ar" ? "rtl" : "ltr"}
          loop
          speed={1000}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          onSlideChange={(s) => setActive(s.realIndex)}
          thumbs={{ swiper: thumbs ?? undefined }}
          pagination={{ el: ".cover-pagination", clickable: true }}
          className="l-swiper-fade h-full w-full"
          style={{ height: "100%", width: "100%", position: "absolute", inset: 0 }}
        >
          {slides.map((s, i) => (
            <SwiperSlide key={s.image}>
              <Image
                src={s.image}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </SwiperSlide>
          ))}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-background/60 via-background/10 to-background/35" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-background to-transparent" />
        </Swiper>
      </div>

      {/* cover__claim — cycling claim word */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-end px-4 pb-10 pt-32 sm:px-6 lg:px-8">
        <div>
          {eyebrow ? (
            <p className="l-label mb-6 text-white/60 [text-shadow:0_1px_3px_rgba(0,0,0,0.5)]">
              {eyebrow}
            </p>
          ) : null}
          <h1
            key={claim}
            className="l-display-1 font-heading font-medium uppercase leading-none tracking-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.45),0_2px_24px_rgba(0,0,0,0.5)]"
            style={{ animation: "l-claim-in 0.6s cubic-bezier(0.22,1,0.36,1) both" }}
          >
            {claim}
          </h1>
          {subtitle ? (
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.5)] sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      {/* cover__cta — per-slide CTA */}
      <div className="relative z-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/15 py-5">
            <div className="flex min-h-12 min-w-0 items-center">
              {slides[active]?.cta ? (
                <CtaButton href={slides[active].cta.href}>
                  {slides[active].cta.label}
                </CtaButton>
              ) : null}
            </div>

            {/* cover__controls — vertical thumbnail rail */}
            <div className="order-last hidden lg:block">
              <Swiper
                modules={[Thumbs]}
                dir={locale === "ar" ? "rtl" : "ltr"}
                onSwiper={setThumbs}
                slidesPerView={4}
                spaceBetween={10}
                watchSlidesProgress
                className="l-swiper-thumbs w-full max-w-md"
              >
                {slides.map((s, i) => (
                  <SwiperSlide key={s.image}>
                    <div
                      className={cn(
                        "relative aspect-[3/2] cursor-pointer overflow-hidden border transition-opacity duration-300",
                        i === active
                          ? "border-white/80 opacity-100"
                          : "border-white/20 opacity-50 hover:opacity-80",
                      )}
                      data-cursor=""
                    >
                      <Image src={s.image} alt="" fill sizes="160px" className="object-cover" />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* cover__pagination */}
            <div className="flex shrink-0 items-center gap-4">
              <span className="hidden items-center gap-4 sm:flex">
                <span className="font-heading text-xs tracking-[0.3em] text-white/60">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="relative h-px w-24 bg-white/25" />
                <span className="font-heading text-xs tracking-[0.3em] text-white">
                  {String(slides.length).padStart(2, "0")}
                </span>
              </span>
              <span className="cover-pagination" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
