"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useIsDesktop } from "@/lib/use-is-desktop";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function ParallaxImage({
  src,
  alt,
  className,
  offset = ["start end", "end start"],
  from = "-20%",
  to = "-5%",
  priority = false,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  offset?: [
    "start end" | "start start" | "end start" | "end end",
    "start end" | "start start" | "end start" | "end end",
  ];
  from?: string;
  to?: string;
  priority?: boolean;
  /** How wide the image is drawn, for choosing the file size (next/image
   * `sizes`). Default: the full window width. */
  sizes?: string;
}) {
  const sectionRef = useRef(null);
  // Only on desktop, and not for visitors who prefer reduced motion.
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const moves = isDesktop && reduced === false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset,
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    moves ? [from, to] : ["0%", "0%"],
  );

  return (
    <div ref={sectionRef} className={cn("overflow-hidden", className)}>
      <motion.div
        style={{ y }}
        className={cn(
          "absolute inset-0 will-change-transform",
          moves ? "h-[140%]" : "h-full",
        )}
      >
        <Image
          src={src}
          fill
          alt={alt}
          className="object-cover"
          priority={priority}
          sizes={sizes}
        />
      </motion.div>
    </div>
  );
}
