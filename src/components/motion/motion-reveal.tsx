"use client";

import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealVariant = "fade" | "scale";

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  variant: RevealVariant = "fade",
) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "-40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  return {
    ref,
    revealClassName: cn(
      "motion",
      variant === "scale" ? "_scale" : "_fade",
      active && "_active",
    ),
  };
}

export function MotionReveal({
  children,
  className,
  variant = "fade",
  delay = 0,
  as: Tag = "div",
}: {
  children?: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  as?: ElementType;
}) {
  const { ref, revealClassName } = useReveal<HTMLElement>(variant);

  return (
    <Tag
      ref={ref}
      className={cn(revealClassName, className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
