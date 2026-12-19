"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

// In-page links (e.g. /#diensten) land this far below the top of the window,
// the height of the navbar. A section heading that lands closer to the top
// would stay hidden, because FadeIn waits until an element is 100px inside
// the window. Keep equal to scroll-padding-top in app/globals.css.
const ANCHOR_OFFSET = 96;

/**
 * Lenis smooth scrolling for the whole site, including in-page links. With
 * reduced motion the mouse wheel scrolls normally and links jump at once.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion() === true;
  return (
    <ReactLenis
      root
      options={{
        smoothWheel: !reduced,
        anchors: { offset: -ANCHOR_OFFSET, immediate: reduced },
      }}
    >
      {children}
    </ReactLenis>
  );
}

/**
 * Jumps without animation to `target` (ANCHOR_OFFSET below the top of the
 * window), or to the top of the page when there is no target.
 */
export function jumpTo(target: Element | null, lenis?: Lenis) {
  const top = target
    ? target.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET
    : 0;
  lenis?.scrollTo(top, { immediate: true, duration: 0, force: true });
  window.scrollTo(0, top);
}

/**
 * After each navigation, jumps to the top of the page, or to the section
 * named in the address.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    requestAnimationFrame(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      jumpTo(id ? document.getElementById(id) : null, lenis);
    });
  }, [pathname, lenis]);

  return null;
}
