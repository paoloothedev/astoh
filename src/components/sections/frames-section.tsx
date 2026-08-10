"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/section-header";
import { RoundButton } from "@/components/ui/round-button";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { cn } from "@/lib/utils";

export type FrameCard = {
  slug: string;
  image: string;
  title: string;
  meta?: string;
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
  const [active, setActive] = useState(0);
  const swiperRef = useRef<SwiperClass | null>(null);
  const cards = tabs[active]?.cards ?? [];

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* frames__top — title left, controls right (Laminam) */}
        <MotionReveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeader eyebrow={eyebrow} title={title} action={headerAction} />

          {/* frames__controls — prev + tab rail + next */}
          <div className="flex min-w-0 items-center gap-4">
            <RoundButton
              direction="prev"
              className="frames-prev shrink-0"
              label="Previous"
            />
            <div className="relative min-w-0 max-w-full flex-1 overflow-x-auto rounded-full border border-border/60 p-1">
              <div className="flex items-center gap-1">
                {tabs.map((tab, i) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative shrink-0 rounded-full px-5 py-2.5 transition-colors duration-300",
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
            </div>
            <RoundButton
              direction="next"
              className="frames-next shrink-0"
              label="Next"
            />
          </div>
        </MotionReveal>

        {/* frames__wrapper — card rail */}
        <MotionReveal className="relative mt-14" delay={0.1}>
          <Swiper
            key={active}
            modules={[Navigation]}
            dir={locale === "ar" ? "rtl" : "ltr"}
            onSwiper={(s) => (swiperRef.current = s)}
            slidesPerView={1.1}
            spaceBetween={16}
            navigation={{
              prevEl: ".frames-prev",
              nextEl: ".frames-next",
            }}
            breakpoints={{
              640: { slidesPerView: 2.2, spaceBetween: 20 },
              1024: { slidesPerView: 3.2, spaceBetween: 24 },
            }}
            className="overflow-visible"
          >
            {cards.map((card) => (
              <SwiperSlide key={card.slug}>
                <Link
                  href={`/products/${card.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden border border-border/60 bg-card"
                  data-cursor=""
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    {card.meta ? (
                      <p className="l-label mb-2 text-white/70">{card.meta}</p>
                    ) : null}
                    <h3 className="l-display-4 font-heading font-medium text-white">
                      {card.title}
                    </h3>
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
