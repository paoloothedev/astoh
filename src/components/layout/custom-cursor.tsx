"use client";

import { useEffect, useState } from "react";
import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { Expand } from "lucide-react";

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

type CursorMode = "discover" | "gallery" | null;

export function CustomCursor() {
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const reduce = useReducedMotion();
  const t = useTranslations("common");
  const [mode, setMode] = useState<CursorMode>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 400, damping: 40, mass: 0.6 });

  const active = finePointer && !reduce;
  const show = active && mode !== null;

  useEffect(() => {
    if (!show) {
      document.documentElement.classList.remove("l-cursor");
      return;
    }
    document.documentElement.classList.add("l-cursor");
    return () => document.documentElement.classList.remove("l-cursor");
  }, [show]);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;
      if (target) {
        const value = target.dataset.cursor;
        setMode(value === "gallery" ? "gallery" : "discover");
      } else {
        setMode(null);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [active, x, y]);

  if (!active) return null;

  const stateClass =
    mode === "gallery" ? "_expand-hover" : mode === "discover" ? "_link-hover" : "";

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] hidden md:block"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className={`l-cursor__inner size-[100px] -translate-x-1/2 -translate-y-1/2 ${stateClass}`}
        animate={{ scale: show ? 1 : 0, opacity: show ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <span className="l-cursor__link">
          <span>{t("cursorDiscover")}</span>
        </span>
        <span className="l-cursor__expand">
          <Expand aria-hidden />
          <span>{t("cursorGallery")}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}
