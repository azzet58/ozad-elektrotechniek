"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

// Lenis smooth scrolling. Re-exported from a client file so the server root
// layout can render it.
export { ReactLenis };

/** Jumps to the top of the page after each navigation. */
export function ScrollToTop() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    requestAnimationFrame(() => {
      if (lenis) {
        lenis.scrollTo(0, {
          immediate: true,
          duration: 0,
          force: true,
        });
      }
      window.scrollTo(0, 0);
    });
  }, [pathname, lenis]);

  return null;
}
