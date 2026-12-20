"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Text that appears letter by letter once it comes into view; with reduced
 * motion it is shown at once. Screen readers get the whole text, not the
 * separate letters.
 */
export function TypingText({
  text,
  className,
  speed = 0.01,
  delay = 0,
}: {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  return (
    <span ref={ref} className={cn("will-change-transform", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              duration: 0.01,
              delay: delay + index * speed,
            }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
