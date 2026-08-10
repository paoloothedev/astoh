"use client";

import { useRef } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import { SectionHeader } from "@/components/ui/section-header";
import { RoundButton } from "@/components/ui/round-button";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { cn } from "@/lib/utils";

export function CarouselSection({
  eyebrow,
  title,
  children,
  headerAction,
  className,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode[];
  headerAction?: React.ReactNode;
  className?: string;
}) {
  const locale = useLocale();
  const swiperRef = useRef<SwiperClass | null>(null);

  return (
    <section className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* carousel__title — title left, buttons + action right (Laminam _alt) */}
        <MotionReveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeader eyebrow={eyebrow} title={title} />
          <div className="flex shrink-0 items-center gap-3">
            {headerAction}
            <RoundButton direction="prev" className="carousel-prev" label="Previous" />
            <RoundButton direction="next" className="carousel-next" label="Next" />
          </div>
        </MotionReveal>

        <MotionReveal className="relative mt-12" delay={0.1}>
          <Swiper
            modules={[Navigation]}
            dir={locale === "ar" ? "rtl" : "ltr"}
            onSwiper={(s) => (swiperRef.current = s)}
            slidesPerView={1.1}
            spaceBetween={16}
            navigation={{
              prevEl: ".carousel-prev",
              nextEl: ".carousel-next",
            }}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="overflow-visible"
          >
            {children.map((child, i) => (
              <SwiperSlide key={i}>{child}</SwiperSlide>
            ))}
          </Swiper>
        </MotionReveal>
      </div>
    </section>
  );
}
