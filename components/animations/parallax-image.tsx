"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useIsDesktop } from "@/lib/use-is-desktop";

export function ParallaxImage({
  src,
  alt,
  className,
  offset = ["start end", "end start"],
  from = "-20%",
  to = "-5%",
  priority = false,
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
}) {
  const sectionRef = useRef(null);
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset,
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? [from, to] : ["0%", "0%"],
  );

  return (
    <div ref={sectionRef} className={cn("overflow-hidden", className)}>
      <motion.div
        style={{ y }}
        className={cn(
          "absolute inset-0 will-change-transform",
          isDesktop ? "h-[140%]" : "h-full",
        )}
      >
        <Image
          src={src}
          fill
          alt={alt}
          className="object-cover"
          priority={priority}
        />
      </motion.div>
    </div>
  );
}
