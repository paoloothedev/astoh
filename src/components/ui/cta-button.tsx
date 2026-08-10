"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function CtaButton({
  href,
  children,
  className,
  tone = "light",
  magnet = true,
  target,
  rel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "inverse";
  magnet?: boolean;
  target?: string;
  rel?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    if (!magnet || reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.32;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  }

  const isExternal = href.startsWith("http");

  const inner = (
    <>
      <span className="l-cta-fill absolute inset-0 translate-x-[-101%] bg-primary" aria-hidden />
      <span
        className={cn(
          "relative z-10 flex items-center gap-3 transition-colors duration-300",
          tone === "light"
            ? "text-foreground group-hover:text-background"
            : "text-background group-hover:text-primary",
        )}
      >
        <span className="l-label">{children}</span>
        <ArrowRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden />
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block will-change-transform"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {isExternal ? (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={cn(
            "group relative inline-flex h-12 items-center overflow-hidden border px-7",
            tone === "light"
              ? "border-foreground/40 hover:border-primary"
              : "border-background/40 hover:border-primary",
            className,
          )}
        >
          {inner}
        </a>
      ) : (
        <Link
          href={href}
          className={cn(
            "group relative inline-flex h-12 items-center overflow-hidden border px-7",
            tone === "light"
              ? "border-foreground/40 hover:border-primary"
              : "border-background/40 hover:border-primary",
            className,
          )}
        >
          {inner}
        </Link>
      )}
    </motion.div>
  );
}
