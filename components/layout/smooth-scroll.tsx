"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

// In-page links (e.g. /#diensten) land this far below the top of the window,
// the height of the navbar. A section heading that lands closer to the top
// would stay hidden, because FadeIn waits until an element is 100px inside
// the window. Keep equal to scroll-padding-top in app/globals.css.
const ANCHOR_OFFSET = 96;

/** Lenis smooth scrolling for the whole site, including in-page links. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ anchors: { offset: -ANCHOR_OFFSET } }}>
      {children}
    </ReactLenis>
  );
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
      const target = id ? document.getElementById(id) : null;
      const top = target
        ? target.getBoundingClientRect().top + window.scrollY - ANCHOR_OFFSET
        : 0;
      if (lenis) {
        lenis.scrollTo(top, { immediate: true, duration: 0, force: true });
      }
      window.scrollTo(0, top);
    });
  }, [pathname, lenis]);

  return null;
}
