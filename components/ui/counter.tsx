"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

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
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;

    const controls = animate(from, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.floor(v)),
    });

    return () => controls.stop();
  }, [inView, from, to]);

  // The final value, invisible, reserves the width so the layout does not
  // shift while counting, whatever the number.
  return (
    <span ref={ref} className="inline-grid">
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {to.toLocaleString("nl-NL")}
        {suffix}
      </span>
      <span className="col-start-1 row-start-1">
        {value.toLocaleString("nl-NL")}
        {suffix}
      </span>
    </span>
  );
}
