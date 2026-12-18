"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { certificates } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Certification and training logos (content/site.ts, `certificates`) moving
 * slowly from right to left below the home page hero.
 *
 * The row holds the logos LOGO_SETS times and moves left by exactly one set
 * per animation cycle, so it loops without a seam. Every logo is followed by
 * the same gap, also the last of a set, so the spacing never changes. Logo
 * widths are rounded to whole pixels, so every set is exactly as wide as the
 * first and the loop point shows no shift. Eight
 * sets fill screens up to about 4400px wide. The speed is the duration of
 * --animate-logo-strip in app/globals.css (seconds per set).
 *
 * Only the first set is read out by screen readers. With reduced motion the
 * row stands still and shows one set, centred.
 */
const LOGO_SETS = 8;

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

export default function CertificatesStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Certificeringen en erkenningen"
      className="relative border-y border-neutral-200 bg-neutral-50"
    >
      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] py-8 motion-reduce:[mask-image:none] md:py-10 2xl:py-12">
        <ul
          style={{ "--logo-sets": LOGO_SETS } as React.CSSProperties}
          className={cn(
            "animate-logo-strip flex w-max items-center [--logo-height:2.5rem] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center md:[--logo-height:3rem] 2xl:[--logo-height:4rem]",
            paused && "[animation-play-state:paused]",
          )}
        >
          {logos.map((logo) => (
            <li
              key={logo.key}
              aria-hidden={logo.copy || undefined}
              className={cn(
                "mr-18 shrink-0 md:mr-22 2xl:mr-30",
                logo.copy && "motion-reduce:hidden",
                logo.lastOfSet && "motion-reduce:mr-0!",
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
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Start de animatie" : "Pauzeer de animatie"}
        // In the corner, in the strip's padding, clear of the logos.
        className="absolute right-1 bottom-1 flex size-6 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-neutral-800 motion-reduce:hidden md:right-2 md:bottom-2 md:size-7"
      >
        {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
      </button>
    </section>
  );
}
