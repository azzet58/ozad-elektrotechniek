import "./globals.css";
import localFont from "next/font/local";
import { ReactLenis } from "@/utils/lenis";
import "lenis/dist/lenis.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisScrollToTop from "@/utils/lenis-scroll-to-top";
import { FadeIn } from "@/components/animations/fade-in";
import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { company } from "@/content/site";

export const metadata: Metadata = {
  // Pages set only their own name, e.g. "Contact" -> "Contact | Özad
  // Elektrotechniek". Pages without a title (home, 404) use the default.
  title: {
    default: "Özad Elektrotechniek | Elektro-installatiebedrijf Rotterdam",
    template: `%s | ${company.name}`,
  },
  description:
    "Özad Elektrotechniek B.V. is een elektro-installatiebedrijf gevestigd in Rotterdam. Gespecialiseerd in nieuwbouw, utiliteitsbouw, renovatie en brandveiligheid.",
  keywords: [
    "elektricien Rotterdam",
    "elektro-installatie",
    "nieuwbouw elektra",
    "utiliteitsbouw",
    "brandveiligheid",
    "Özad Elektrotechniek",
  ],
  openGraph: {
    title: "Özad Elektrotechniek | Elektro-installatiebedrijf Rotterdam",
    description:
      "Gespecialiseerd in nieuwbouw, utiliteitsbouw, renovatie en brandveiligheid.",
    url: company.url,
    siteName: company.name,
    locale: "nl_NL",
    type: "website",
  },
  verification: {
    google: "Hs0qGhdu36_bT7qCrFB75NnYhPWvxPXfn5iCbKRLGHQ",
  },
};

// Self-hosted copies of the Google Fonts files production served in Dec 2026
// (Latin subset, which covers all site text), so builds do not depend on
// Google Fonts and typography cannot change unexpectedly.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const anton = localFont({
  src: "./fonts/anton-latin.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${inter.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <ReactLenis root>
        <LenisScrollToTop />
        <Analytics />
        <SpeedInsights />
        <body className={`flex min-h-screen flex-col font-sans antialiased`}>
          <header>
            <Navbar />
          </header>
          <main className="grow">{children}</main>
          <footer className="bg-neutral-900">
            <FadeIn>
              <Footer />
            </FadeIn>
          </footer>
        </body>
      </ReactLenis>
    </html>
  );
}
