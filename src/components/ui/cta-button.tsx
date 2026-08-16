"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function CtaButton({
  href,
  children,
  className,
  tone = "light",
  target,
  rel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "inverse";
  target?: string;
  rel?: string;
}) {
  const reduce = useReducedMotion();
  const [ripple, setRipple] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [hovered, setHovered] = useState(false);

  const rippleSize = useMemo(() => Math.hypot(320, 320), []);

  function onMouseEnter(e: React.MouseEvent) {
    setHovered(true);
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  }

  function onMouseLeave() {
    setHovered(false);
    setRipple((r) => ({ ...r, active: false }));
  }

  const isExternal = href.startsWith("http");

  const inner = (
    <>
      {/* Laminam-style ripple: expands from cursor entry point */}
      {!reduce ? (
        <span
          className="absolute rounded-full bg-primary pointer-events-none"
          style={{
            width: ripple.active ? rippleSize : 0,
            height: ripple.active ? rippleSize : 0,
            top: ripple.y,
            left: ripple.x,
            transform: "translate(-50%, -50%)",
            opacity: ripple.active ? 1 : 0,
            transition:
              "width 0.6s cubic-bezier(0.22, 1, 0.36, 1), height 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            borderRadius: "9999px",
          }}
          aria-hidden
        />
      ) : null}
      <span
        className={cn(
          "relative z-10 flex items-center gap-3 transition-colors duration-300",
          tone === "light"
            ? "text-foreground group-hover:text-background"
            : "text-background group-hover:text-primary",
        )}
      >
        <span className="l-label">{children}</span>
        <motion.span
          aria-hidden
          className="inline-flex size-4 shrink-0 items-center justify-center rtl:-scale-x-100"
          animate={{ x: hovered && !reduce ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <ArrowRight className="size-4" />
        </motion.span>
      </span>
    </>
  );

  return isExternal ? (
    <a
      href={href}
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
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
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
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
  );
}
