"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { certificates } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Certification and training logos (content/site.ts, `certificates`) moving
 * slowly from right to left below the home page hero.
 *
 * The row holds the logos LOGO_SETS times. Every frame it moves left at a
 * constant speed; after one set it jumps back by exactly one set, which
 * looks identical, so the loop has no seam. Every logo is followed by the
 * same gap, also the last of a set, and logo widths are rounded to whole
 * pixels, so all sets are equally wide. The set width is measured from the
 * rendered row and follows screen size changes. Eight sets fill screens up
 * to about 4400px wide.
 *
 * Pausing (button, or the mouse over the strip) stops the row where it is.
 * The row also stops while it is off screen. With reduced motion the logos
 * stand still, one set centred, with a button to start them anyway.
 *
 * Only the first set is read out by screen readers.
 */
const LOGO_SETS = 8;

// Seconds to move one set of logos: about the client's reference speed.
// Lower is faster.
const SECONDS_PER_SET = 75;

// Height of the logos at the largest size (--logo-height at 2xl); next/image
// uses it to choose the file size.
const LOGO_HEIGHT = 64;

const logos = Array.from({ length: LOGO_SETS }, (_, set) =>
  certificates.map((logo, index) => ({
    ...logo,
    key: `${set}-${index}`,
    copy: set > 0,
    lastOfSet: index === certificates.length - 1,
  })),
).flat();

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** The visitor's reduced-motion setting, followed live. `null` until known
 * (server render and first client render), so both render the same. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState<boolean | null>(null);
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

export default function CertificatesStrip() {
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice with the button; until then the setting decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const inView = useInView(sectionRef);
  const hovered = useRef(false);
  const setWidth = useRef(0);
  const x = useMotionValue(0);

  const playing = choice ? choice === "play" : reduced === false;
  // Reduced motion and no choice yet: one still set, centred.
  const still = reduced === true && choice === null;
  // Before the setting is known, CSS shows the still version to visitors
  // who prefer reduced motion, so it does not change after loading.
  const unknown = reduced === null;

  // Width of one set, from the rendered row; keeps the position in the
  // loop when the width changes (screen resize, breakpoints).
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(() => {
      const width = row.getBoundingClientRect().width / LOGO_SETS;
      if (setWidth.current > 0 && width > 0) {
        x.set((x.get() / setWidth.current) * width);
      }
      setWidth.current = width;
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, [x]);

  // Moves the row; runs outside React, so no re-renders while it moves.
  useAnimationFrame((_, delta) => {
    const width = setWidth.current;
    if (!playing || still || !inView || hovered.current || width === 0) {
      return;
    }
    let next = x.get() - (width / SECONDS_PER_SET) * (delta / 1000);
    while (next <= -width) next += width;
    x.set(next);
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Certificeringen en erkenningen"
      className="relative border-y border-neutral-200 bg-neutral-50"
    >
      <div
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") hovered.current = true;
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        className={cn(
          "overflow-hidden py-8 md:py-10 2xl:py-12",
          !still &&
            "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
          unknown && "motion-reduce:[mask-image:none]",
        )}
      >
        <motion.ul
          ref={rowRef}
          style={{ x: still ? 0 : x }}
          className={cn(
            "flex w-max items-center [--logo-height:2.5rem] md:[--logo-height:3rem] 2xl:[--logo-height:4rem]",
            still && "w-full justify-center",
            unknown && "motion-reduce:w-full motion-reduce:justify-center",
          )}
        >
          {logos.map((logo) => (
            <li
              key={logo.key}
              aria-hidden={logo.copy || undefined}
              className={cn(
                "mr-18 shrink-0 md:mr-22 2xl:mr-30",
                logo.copy && still && "hidden",
                logo.copy && unknown && "motion-reduce:hidden",
                logo.lastOfSet && still && "mr-0!",
                logo.lastOfSet && unknown && "motion-reduce:mr-0!",
              )}
            >
              <Image
                src={logo.src}
                alt={logo.copy ? "" : logo.alt}
                width={Math.round((LOGO_HEIGHT * logo.width) / logo.height)}
                height={LOGO_HEIGHT}
                // Not lazy: the copies start outside the strip and would
                // load late (three small files, fetched once).
                loading="eager"
                style={
                  {
                    "--logo-ratio": logo.width / logo.height,
                  } as React.CSSProperties
                }
                className="h-(--logo-height) w-[round(calc(var(--logo-height)*var(--logo-ratio)),1px)] object-contain"
              />
            </li>
          ))}
        </motion.ul>
      </div>
      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pauzeer de animatie" : "Start de animatie"}
        // In the corner, in the strip's padding, clear of the logos.
        className={cn(
          "absolute right-1 bottom-1 flex size-6 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-neutral-800 md:right-2 md:bottom-2 md:size-7",
          unknown && "motion-reduce:hidden",
        )}
      >
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </section>
  );
}
