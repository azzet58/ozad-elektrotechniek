"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * The hero's background video with a pause/play button in the corner.
 * It starts by itself, except for visitors who prefer reduced motion: they
 * see the still image and can start the video with the button.
 *
 * The button follows what the video actually does: if the browser refuses
 * to play it (e.g. power saving) or the file fails, it offers "Start".
 *
 * A black cover hides the empty video area while the page loads (no white
 * flash) and fades out once the photo or the first video frame is ready,
 * or the files fail. It is in the HTML from the start, so it works before
 * the page's JavaScript runs; it never takes clicks.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice with the button; until then the setting decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const wanted = choice ? choice === "play" : reduced === false;
  // Whether the video really plays (its play and pause events).
  const [playing, setPlaying] = useState(false);
  // Whether the photo or a video frame can be shown: lifts the cover.
  const [ready, setReady] = useState(false);
  const reveal = () => setReady(true);
  // Once faded, the cover leaves the page: even invisible, it would make the
  // browser draw the photo slightly differently.
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setCovered(false), 800);
    return () => clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    // The photo is the same file the video shows, so it comes from the cache
    // or shares the download. Settles when it can be shown, also if it was
    // cached or loaded before this script ran, and on failure.
    let active = true;
    const image = new Image();
    image.src = poster;
    image.decode().then(
      () => active && setReady(true),
      () => active && setReady(true),
    );
    return () => {
      active = false;
    };
  }, [poster]);

  function play(video: HTMLVideoElement) {
    // Browsers may refuse (e.g. power saving); the still image stays then.
    video.play().catch(() => setPlaying(false));
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (wanted) play(video);
    else video.pause();
  }, [wanted]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    setChoice(playing ? "pause" : "play");
    // Also when the choice was already "play" but the browser refused.
    if (playing) video.pause();
    else play(video);
  }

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
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          reveal();
        }}
        onLoadedData={reveal}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {covered && (
        <div
          data-hero-cover
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-black transition-opacity duration-700 ease-out",
            // Fallback if the script never runs: gone after 6 s. Dropped
            // once the script lifts the cover (Firefox would otherwise let it
            // block the fade).
            ready
              ? "opacity-0"
              : "animate-[hero-cover-out_700ms_ease-out_6s_forwards]",
          )}
        />
      )}
      {/* Without JavaScript: no cover at all. */}
      <noscript>
        <style>{"[data-hero-cover]{display:none}"}</style>
      </noscript>
      <button
        type="button"
        onClick={toggle}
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
