"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { MarqueeRow } from "@/components/animations/marquee-row";
import { Counter, useCountUp } from "@/components/ui/counter";
import { stats } from "@/content/home";
import { certificates } from "@/content/site";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

// Seconds each row takes to move one item further; lower is faster. Figures
// stand further apart than logos, so with these values both rows move at
// about the same speed (4 to 10px per second, depending on screen size).
const SECONDS_PER_FIGURE = 35;
const SECONDS_PER_LOGO = 25;

// Height of the logos at the largest size (--logo-height at 2xl); next/image
// uses it to choose the file size.
const LOGO_HEIGHT = 64;

/**
 * Key figures moving slowly to the right, with the certification logos
 * moving to the left beneath them, below "Over ons". Content:
 * content/home.ts (`stats`) and content/site.ts (`certificates`); any number
 * of either works. An empty list leaves out its row; with both empty the
 * section is left out.
 *
 * Pausing (button, or the mouse over the section) stops both rows where they
 * are. They also stop while off screen. With reduced motion every figure and
 * logo shows once, standing still, with the button to start them anyway.
 */
export default function StatsCertificates() {
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice with the button; until then the setting decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [hovered, setHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const seen = useInView(sectionRef, { once: true });
  const progress = useCountUp(seen && reduced === false);

  const playing = choice ? choice === "play" : reduced === false;
  const moving = playing && inView && !hovered;

  if (stats.length === 0 && certificates.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Cijfers en certificeringen"
      // Turns on the `still:` classes. "unknown": before the setting is
      // known, CSS decides, so nothing changes after loading.
      data-motion={
        choice || reduced === false ? "moving" : reduced ? "still" : "unknown"
      }
      className="relative mb-12 border-y border-neutral-200 bg-neutral-50 2xl:mb-24"
    >
      <div
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        className="still:[mask-image:none] flex flex-col gap-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] py-8 md:py-10 2xl:gap-18 2xl:pt-16 2xl:pb-12"
      >
        {stats.length > 0 && (
          <MarqueeRow
            label="Cijfers"
            direction="right"
            secondsPerItem={SECONDS_PER_FIGURE}
            playing={moving}
            // Still: two columns on phones; from md as many as fit share a
            // row, the rest wrap, centred.
            className="still:mx-auto still:max-w-site still:flex-wrap still:justify-center still:gap-x-6 still:gap-y-8 still:px-4 still:md:px-8 text-center"
            itemClassName="mr-16 md:mr-28 md:space-y-1 xl:mr-44 2xl:mr-52 2xl:space-y-2 still:basis-[calc(50%-0.75rem)] still:md:min-w-28 still:md:flex-1 still:md:basis-0 still:2xl:min-w-48"
            items={stats.map((stat) => ({
              key: stat.label,
              render: () => (
                <>
                  <p className="font-heading text-3xl md:text-4xl 2xl:text-6xl">
                    <Counter
                      to={stat.value}
                      suffix={stat.suffix}
                      progress={progress}
                    />
                  </p>
                  <p className="text-xs font-medium md:text-sm 2xl:text-xl">
                    {stat.label}
                  </p>
                </>
              ),
            }))}
          />
        )}
        {certificates.length > 0 && (
          <MarqueeRow
            label="Certificeringen en erkenningen"
            direction="left"
            secondsPerItem={SECONDS_PER_LOGO}
            playing={moving}
            className="still:flex-wrap still:justify-center still:gap-x-10 still:gap-y-6 still:px-4 still:md:gap-x-22 still:2xl:gap-x-30 items-center [--logo-height:2.5rem] md:[--logo-height:3rem] 2xl:[--logo-height:4rem]"
            itemClassName="mr-18 md:mr-22 2xl:mr-30"
            items={certificates.map((logo) => ({
              key: logo.src,
              render: (copy) => (
                <Image
                  src={logo.src}
                  alt={copy ? "" : logo.alt}
                  width={Math.round((LOGO_HEIGHT * logo.width) / logo.height)}
                  height={LOGO_HEIGHT}
                  // Not lazy: the copies start outside the row and would
                  // load late (small files, fetched once).
                  loading="eager"
                  style={
                    {
                      "--logo-ratio": logo.width / logo.height,
                    } as React.CSSProperties
                  }
                  className="h-(--logo-height) w-[round(calc(var(--logo-height)*var(--logo-ratio)),1px)] object-contain"
                />
              ),
            }))}
          />
        )}
      </div>
      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pauzeer de animatie" : "Start de animatie"}
        // In the corner, in the section's padding, clear of the logos.
        // Hidden until the setting is known, for reduced motion.
        className="absolute right-1 bottom-1 flex size-6 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:text-neutral-800 motion-reduce:in-data-[motion=unknown]:hidden md:right-2 md:bottom-2 md:size-7"
      >
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
    </section>
  );
}
