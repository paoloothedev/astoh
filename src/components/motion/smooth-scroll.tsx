"use client";

import { Lenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";

function ReducedMotionGuard() {
  const lenis = useLenis();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis?.destroy();
    }
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <Lenis
      root
      options={{
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      }}
    >
      <ReducedMotionGuard />
      {children}
    </Lenis>
  );
}
