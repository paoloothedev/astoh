"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Typewriter({
  words,
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1800,
}: TypewriterProps) {
  const [reduced] = useState(prefersReducedMotion);
  const [text, setText] = useState(
    () => (prefersReducedMotion() ? (words[words.length - 1] ?? "") : ""),
  );

  useEffect(() => {
    if (reduced) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    function tick() {
      const current = words[wordIndex] ?? "";
      const target = deleting ? charIndex - 1 : charIndex + 1;
      setText(current.slice(0, target));

      if (!deleting && target === current.length) {
        deleting = true;
        timeout = setTimeout(tick, pause);
        return;
      }
      if (deleting && target === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
      } else {
        charIndex = target;
      }

      timeout = setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
    }

    timeout = setTimeout(tick, pause);
    return () => clearTimeout(timeout);
  }, [words, typeSpeed, deleteSpeed, pause, reduced]);

  return (
    <span aria-live="off">
      {text}
      <span
        aria-hidden
        className="ml-1 inline-block h-[1em] w-[0.06em] animate-pulse bg-primary align-middle"
      />
    </span>
  );
}
