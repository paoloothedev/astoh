"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ImageDouble({
  eyebrow,
  title,
  body,
  image,
  alt,
  action,
  flip = false,
  stats,
  className,
  mediaClassName,
  mediaSecondary,
  mediaSecondaryAlt,
  heading,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  image: string;
  alt: string;
  action?: React.ReactNode;
  flip?: boolean;
  stats?: { value: string; label: string }[];
  className?: string;
  mediaClassName?: string;
  mediaSecondary?: string;
  mediaSecondaryAlt?: string;
  heading?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const bodyEl = (
    <>
      {body ? (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {body}
        </p>
      ) : null}

      {stats && stats.length ? (
        <div className="mt-10 flex gap-10 border-t border-border/60 pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="l-display-3 font-heading font-medium text-primary">
                {s.value}
              </p>
              <p className="l-label mt-2 text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      ) : null}

      {action ? <div className="mt-10">{action}</div> : null}
    </>
  );

  /* Two-image _switch layout (Laminam) */
  if (mediaSecondary) {
    return (
      <section ref={ref} className={cn("overflow-hidden py-24 sm:py-32", className)}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-8">
              {eyebrow ? (
                <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
              ) : null}
              <h2 className="l-display-3 font-heading font-medium text-balance">
                {heading ?? title}
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Large media — outboard left */}
            <Reveal className="lg:col-span-7">
              <div
                className={cn(
                  "relative aspect-[3/4] overflow-hidden",
                  mediaClassName,
                )}
                data-cursor="discover"
              >
                <motion.div
                  style={{ y }}
                  className="absolute -inset-y-[10%] inset-x-0"
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>
            </Reveal>

            {/* Small media + content */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                {mediaSecondary ? (
                  <div className="relative aspect-[3/4] overflow-hidden" data-cursor="discover">
                    <motion.div
                      style={{ y }}
                      className="absolute -inset-y-[10%] inset-x-0"
                    >
                      <Image
                        src={mediaSecondary}
                        alt={mediaSecondaryAlt ?? alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                ) : null}
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10">{bodyEl}</div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* Single-image variant (About page) */
  return (
    <section ref={ref} className={cn("overflow-hidden py-24 sm:py-32", className)}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className={cn(flip && "lg:order-2")}>
          <div
            className={cn(
              "relative aspect-[3/4] overflow-hidden",
              mediaClassName,
            )}
            data-cursor="discover"
          >
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
          {eyebrow ? (
            <p className="l-label mb-5 text-muted-foreground">{eyebrow}</p>
          ) : null}
          <h2 className="l-display-3 font-heading font-medium text-balance">
            {title}
          </h2>
          {bodyEl}
        </Reveal>
      </div>
    </section>
  );
}
