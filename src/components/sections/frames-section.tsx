"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import { Link } from "@/i18n/navigation";
import { RoundButton } from "@/components/ui/round-button";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { cn } from "@/lib/utils";

export type FrameCard = {
  slug: string;
  image: string;
  title: string;
  meta?: string;
  href?: string;
};

export function FramesSection({
  eyebrow,
  title,
  tabs,
  headerAction,
}: {
  eyebrow?: string;
  title: string;
  tabs: { id: string; label: string; cards: FrameCard[] }[];
  headerAction?: React.ReactNode;
}) {
  const locale = useLocale();
  const swiperRef = useRef<SwiperClass | null>(null);
  const [active, setActive] = useState(0);

  const slides = tabs
    .map((tab) => ({ id: tab.id, card: tab.cards[0] }))
    .filter((s): s is { id: string; card: FrameCard } => Boolean(s.card));

  const goTo = (i: number) => {
    setActive(i);
    swiperRef.current?.slideTo(i);
  };

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* frames__top — centered title */}
        <MotionReveal className="text-center">
          {eyebrow ? (
            <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
          ) : null}
          {headerAction ? (
            <div className="mb-5 flex justify-center">{headerAction}</div>
          ) : null}
          <h2 className="l-display-3 font-heading font-medium uppercase text-balance">
            {title}
          </h2>
        </MotionReveal>

        {/* frames__controls — centered tab filter + round nav */}
        <MotionReveal
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          delay={0.05}
        >
          <RoundButton
            direction="prev"
            className="frames-prev shrink-0"
            label="Previous"
          />
          <div className="flex flex-wrap items-center justify-center gap-2">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => goTo(i)}
                className={cn(
                  "relative rounded-full px-5 py-2.5 transition-colors duration-300",
                  active === i
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === i ? (
                  <span
                    className="absolute inset-0 rounded-full bg-primary transition-all duration-300"
                    aria-hidden
                  />
                ) : null}
                <span className="l-label relative z-10 whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
          <RoundButton
            direction="next"
            className="frames-next shrink-0"
            label="Next"
          />
        </MotionReveal>

        {/* frames__slider — coverflow carousel (3 visible, scrollable) */}
        <MotionReveal className="relative mt-14" delay={0.1}>
          <Swiper
            modules={[EffectCoverflow, Navigation]}
            dir={locale === "ar" ? "rtl" : "ltr"}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            spaceBetween={24}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 140,
              modifier: 1.2,
              slideShadows: false,
            }}
            navigation={{
              prevEl: ".frames-prev",
              nextEl: ".frames-next",
            }}
            onSwiper={(s) => (swiperRef.current = s)}
            onSlideChange={(s) => setActive(s.realIndex)}
            breakpoints={{
              1024: { spaceBetween: 96 },
            }}
            className="overflow-visible"
          >
            {slides.map(({ id, card }) => (
              <SwiperSlide
                key={id}
                className="!w-[78%] sm:!w-[52%] lg:!w-[34%]"
              >
                <Link
                  href={card.href ?? `/products/${card.slug}`}
                  data-cursor="discover"
                  className="group block"
                >
                  <div className="relative aspect-[3/4] overflow-hidden border border-border/60 bg-card">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 34vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6 text-center">
                    <h5 className="l-display-4 font-heading font-medium text-primary">
                      {card.title}
                    </h5>
                    {card.meta ? (
                      <p className="l-label mt-2 text-muted-foreground">
                        {card.meta}
                      </p>
                    ) : null}
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </MotionReveal>
      </div>
    </section>
  );
}