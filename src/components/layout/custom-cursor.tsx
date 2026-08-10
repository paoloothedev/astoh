"use client";

import { useEffect, useState } from "react";
import { useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor() {
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const reduce = useReducedMotion();
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 400, damping: 40, mass: 0.6 });

  const enabled = finePointer && !reduce;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("l-cursor");
    return () => document.documentElement.classList.remove("l-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;
      if (target) {
        setLabel(target.dataset.cursor ?? "");
        setHovering(true);
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] hidden md:block"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/50 bg-foreground/5 backdrop-blur-[1px]"
        animate={{
          scale: hovering ? 1 : 0.55,
          opacity: hovering ? 1 : 0.75,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        {hovering ? (
          <span className="l-label px-3 text-center text-[0.6rem] leading-none text-foreground">
            {label}
          </span>
        ) : (
          <span className="size-1 rounded-full bg-foreground/70" />
        )}
      </motion.div>
    </motion.div>
  );
}
