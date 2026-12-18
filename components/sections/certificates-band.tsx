"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Container } from "@/components/layout/container";
import { certificates } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Certification and training logos (content/site.ts, `certificates`),
 * scrolling slowly. Two identical rows move left together so the loop has
 * no seam. Each row repeats the logos to at least 8 and is at least as wide
 * as the band, so it never runs empty, however many logos there are. With
 * reduced motion only the logos themselves stand still in one row.
 */
const repeats = Math.ceil(8 / Math.max(1, certificates.length));
const logos = Array.from({ length: repeats }, (_, index) =>
  certificates.map((certificate) => ({ ...certificate, repeat: index > 0 })),
).flat();

export default function CertificatesBand() {
  const [paused, setPaused] = useState(false);

  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={cn(
        "animate-marquee flex min-w-full shrink-0 items-center justify-around gap-x-16 pr-16 group-hover:[animation-play-state:paused] motion-reduce:animate-none 2xl:gap-x-24 2xl:pr-24",
        paused && "[animation-play-state:paused]",
        copy && "motion-reduce:hidden",
      )}
    >
      {logos.map((logo, index) => (
        <li
          key={index}
          aria-hidden={(!copy && logo.repeat) || undefined}
          className={cn("shrink-0", logo.repeat && "motion-reduce:hidden")}
        >
          <Image
            src={logo.src}
            alt={copy || logo.repeat ? "" : logo.alt}
            width={160}
            height={100}
            // Not lazy: the copies outside the visible strip would never
            // load (three small files, fetched once).
            loading="eager"
            className="h-10 w-auto grayscale md:h-12 2xl:h-16"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Certificeringen en opleiding"
      className="bg-white py-8 md:py-12 2xl:py-16"
    >
      <Container className="flex items-center justify-center gap-4">
        <div className="group flex max-w-4xl min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          {row(false)}
          {row(true)}
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Start de animatie" : "Pauzeer de animatie"}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-black motion-reduce:hidden"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      </Container>
    </section>
  );
}
