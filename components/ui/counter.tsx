"use client";

import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Progress of the count, from 0 to 1, for one or more counters: runs once,
 * the first time `start` is true.
 */
export function useCountUp(start: boolean) {
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!start) return;
    const controls = animate(progress, 1, { duration: 2, ease: "easeOut" });
    return () => controls.stop();
  }, [start, progress]);

  return progress;
}

/**
 * A number that counts up with `progress` (useCountUp). Counters that share
 * it always show the same moment, so copies of a number stay equal. With
 * reduced motion it shows the final number straight away. Screen readers
 * only get the final number, not every step.
 */
export function Counter({
  to,
  suffix = "",
  progress,
}: {
  to: number;
  suffix?: string;
  progress: MotionValue<number>;
}) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(() => Math.floor(to * progress.get()));
  useMotionValueEvent(progress, "change", (latest) =>
    setValue(Math.floor(to * latest)),
  );

  const final = `${to.toLocaleString("nl-NL")}${suffix}`;
  const shown = reduced ? to : value;

  // The final value, invisible, reserves the width so the layout does not
  // shift while counting, whatever the number. Without JavaScript it is
  // shown instead of the counting value (app/layout.tsx, <noscript>).
  return (
    <span className="inline-grid">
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
