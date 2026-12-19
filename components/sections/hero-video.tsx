"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The hero's background video with a pause/play button in the corner.
 * It starts by itself, except for visitors who prefer reduced motion: they
 * see the still image and can start the video with the button.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice with the button; until then the setting decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice ? choice === "play" : reduced === false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      // Browsers may refuse (e.g. power saving); the still image stays then.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <>
      {/* No autoPlay attribute: the video must not start before the
          reduced-motion setting is known. */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pauzeer de video" : "Start de video"}
        // Bottom right, clear of the title (bottom left) and the menu (top).
        className={cn(
          "absolute right-4 bottom-4 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/70 md:right-6 md:bottom-6 2xl:right-8 2xl:bottom-8 2xl:size-12",
          reduced === null && "invisible",
        )}
      >
        {playing ? (
          <Pause className="size-4 2xl:size-5" />
        ) : (
          <Play className="size-4 2xl:size-5" />
        )}
      </button>
    </>
  );
}
