"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { FadeIn } from "@/components/animations/fade-in";
import { navLinks } from "@/content/site";
import { Container } from "@/components/layout/container";

// The `md` breakpoint, where the desktop menu replaces the mobile one.
const DESKTOP_MENU = "(min-width: 48rem)";

function isActiveLink(pathname: string, href: string) {
  return pathname === href || (pathname.startsWith(href) && href !== "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile menu after navigating. Done during render, as React
  // recommends for resetting state when a value changes, not in an effect.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setMobileOpen(false);
  }

  const lenis = useLenis();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: no page scrolling (also not by Lenis
  // smooth scrolling), the page behind it cannot be reached with Tab, and
  // Escape closes it. It also closes when the window grows to the desktop
  // menu (md), where it is hidden, so the page does not stay locked.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia(DESKTOP_MENU);
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const behindMenu = document.querySelectorAll<HTMLElement>("main, footer");
    behindMenu.forEach((element) => (element.inert = true));

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      behindMenu.forEach((element) => (element.inert = false));
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileOpen, lenis]);

  useEffect(() => {
    const checkNavTheme = () => {
      const navbar = document.querySelector("nav");
      if (!navbar) return;

      const navRect = navbar.getBoundingClientRect();
      const checkPoint = navRect.top + navRect.height / 2;

      const sections = document.querySelectorAll("[data-nav-theme]");

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= checkPoint && rect.bottom >= checkPoint) {
          const theme = section.getAttribute("data-nav-theme");
          setIsDark(theme === "dark");
        }
      });
    };

    checkNavTheme();
    window.addEventListener("scroll", checkNavTheme);
    window.addEventListener("resize", checkNavTheme);

    return () => {
      window.removeEventListener("scroll", checkNavTheme);
      window.removeEventListener("resize", checkNavTheme);
    };
  }, [pathname]);

  return (
    <>
      <nav className="absolute top-0 z-50 h-24 w-full">
        <Container className="h-full">
          <div className="flex h-full items-center justify-between">
            <Link href="/">
              <Image
                src="/images/logos/ozad-elektrotechniek-logo-black.webp"
                width={150}
                height={150}
                alt="Özad Elektrotechniek Logo"
                priority
                className={
                  isDark || mobileOpen
                    ? "w-26 brightness-0 invert 2xl:w-36"
                    : "w-26 2xl:w-36"
                }
              />
            </Link>
            <ul className="hidden items-center gap-6 font-medium md:flex 2xl:gap-8 2xl:text-xl">
              {navLinks.map((item) => {
                const isActive = isActiveLink(pathname, item.href);
                return (
                  <li key={item.href}>
                    {item.isButton ? (
                      <Button
                        asChild
                        className="h-full cursor-pointer rounded-full bg-blue-600 text-xs font-bold hover:bg-blue-700 md:text-sm 2xl:text-lg"
                      >
                        <Link href={item.href}>{item.title}</Link>
                      </Button>
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center gap-1 transition-colors ${
                          isActive
                            ? "text-blue-600"
                            : isDark
                              ? "text-white hover:text-blue-600"
                              : "text-black hover:text-blue-600"
                        }`}
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-menu"
              className={
                isDark || mobileOpen
                  ? "text-white md:hidden"
                  : "text-black md:hidden"
              }
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Sluit menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>
          </div>
        </Container>
      </nav>
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="font-heading fixed inset-0 z-40 flex flex-col justify-center gap-6 bg-black px-6 md:hidden"
        >
          {navLinks.map((item) => {
            const isActive = isActiveLink(pathname, item.href);
            return (
              <div key={item.href}>
                {item.isButton ? (
                  <FadeIn>
                    <Button
                      asChild
                      className="mt-6 w-full rounded-full bg-blue-600 font-sans font-bold hover:bg-black"
                    >
                      <Link href={item.href}>{item.title}</Link>
                    </Button>
                  </FadeIn>
                ) : (
                  <FadeIn>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-1 text-3xl font-medium transition-colors ${
                        isActive
                          ? "text-blue-600"
                          : "text-white hover:text-blue-600"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </FadeIn>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
