"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Milliseconds; the same 6 s as the cover's CSS fade below. */
const COVER_LIMIT = 6000;

/**
 * The hero's background video with a pause/play button in the corner.
 * It starts by itself, except for visitors who prefer reduced motion: they
 * see the still image and can start the video with the button.
 *
 * The button follows what the video actually does: if the browser refuses
 * to play it (e.g. power saving) or the file fails, it offers "Start".
 *
 * A black cover hides the empty video area while the page loads (no white
 * flash) and fades out once the picture behind it is on screen: the video's
 * first frame when it plays, otherwise the photo (also when the files fail).
 * It is in the HTML from the start, so it works before the page's JavaScript
 * runs; it never takes clicks.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // The visitor's own choice with the button; until then the setting decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const wanted = choice ? choice === "play" : reduced === false;
  // Whether the video really plays (its play and pause events).
  const [playing, setPlaying] = useState(false);
  // Whether the cover can lift: the picture behind it is on screen.
  const [ready, setReady] = useState(false);
  // Once faded, the cover leaves the page: even invisible, it would make the
  // browser draw the photo slightly differently.
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setCovered(false), 800);
    return () => clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (reduced) afterPosterDrawn(videoRef.current, () => setReady(true));
  }, [reduced]);

  useEffect(() => {
    // The script runs, so the cover's own CSS fade is not needed: on a slow
    // connection it would uncover an empty hero. (Left alone once started.)
    for (const fade of coverRef.current?.getAnimations() ?? [])
      if (Number(fade.currentTime) < COVER_LIMIT) fade.cancel();
    // Instead: if the video takes too long, show the photo.
    const timer = setTimeout(
      () => afterPosterDrawn(videoRef.current, () => setReady(true)),
      COVER_LIMIT,
    );
    return () => clearTimeout(timer);
  }, []);

  function play(video: HTMLVideoElement) {
    // Browsers may refuse (e.g. power saving); the still image stays then.
    video.play().catch(() => {
      setPlaying(false);
      afterPosterDrawn(video, () => setReady(true));
    });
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
        onPlaying={(event) =>
          afterFrameDrawn(event.currentTarget, () => setReady(true))
        }
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          afterPosterDrawn(videoRef.current, () => setReady(true));
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {covered && (
        <div
          ref={coverRef}
          data-hero-cover
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 bg-black transition-opacity duration-700 ease-[cubic-bezier(0.45,0,0.55,1)]",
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

/** Calls `done` one frame after the browser drew what is on screen now. */
function afterNextFrame(done: () => void) {
  requestAnimationFrame(() => requestAnimationFrame(done));
}

/** For the cover: once the playing video's current frame is on screen
 * (loadeddata only means a frame exists, not that it was drawn). */
function afterFrameDrawn(video: HTMLVideoElement, done: () => void) {
  if ("requestVideoFrameCallback" in video)
    video.requestVideoFrameCallback(() => afterNextFrame(done));
  else afterNextFrame(done);
}

/** For the cover when the video does not play: once the still image is
 * decoded and drawn (also when it fails, so the cover never stays). It is
 * a different picture from the video's first frame, so it is only revealed
 * when the video does not play. */
function afterPosterDrawn(video: HTMLVideoElement | null, done: () => void) {
  const image = new Image();
  image.src = video?.poster ?? "";
  image.decode().then(
    () => afterNextFrame(done),
    () => afterNextFrame(done),
  );
}
