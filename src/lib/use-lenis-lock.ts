"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

export function useLenisLock(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, [locked, lenis]);
}
