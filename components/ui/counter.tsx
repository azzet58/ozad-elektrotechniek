"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * A number that counts up once it comes into view. With reduced motion it
 * shows the final number straight away. Screen readers only get the final
 * number, not every step.
 */
export function Counter({
  from = 0,
  to,
  suffix = "",
}: {
  from?: number;
  to: number;
  suffix?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView || reduced !== false) return;

    const controls = animate(from, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.floor(v)),
    });

    return () => controls.stop();
  }, [inView, reduced, from, to]);

  const final = `${to.toLocaleString("nl-NL")}${suffix}`;
  const shown = reduced ? to : value;

  // The final value, invisible, reserves the width so the layout does not
  // shift while counting, whatever the number. Without JavaScript it is
  // shown instead of the counting value (app/layout.tsx, <noscript>).
  return (
    <span ref={ref} className="inline-grid">
      <span
        className="invisible col-start-1 row-start-1"
        aria-hidden="true"
        data-counter-final
      >
        {final}
      </span>
      <span
        className="col-start-1 row-start-1"
        aria-hidden="true"
        data-counter-value
      >
        {shown.toLocaleString("nl-NL")}
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
