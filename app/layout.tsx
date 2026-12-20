import "./globals.css";
import { anton, antonExt, inter, interExt } from "./fonts";
import { ScrollToTop, SmoothScroll } from "@/components/layout/smooth-scroll";
import "lenis/dist/lenis.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { FadeIn } from "@/components/animations/fade-in";
import { MotionPreferences } from "@/components/animations/motion-preferences";
import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { company } from "@/content/site";
import { sharedOpenGraph } from "@/lib/metadata";

// Elements that animate in start invisible (inline opacity 0); counters
// show their final value.
const NO_SCRIPT_CSS = [
  '[style*="opacity:0"]{opacity:1!important;transform:none!important}',
  "[data-counter-value]{display:none}",
  "[data-counter-final]{visibility:visible!important}",
].join("");

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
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
    ...sharedOpenGraph,
    title: "Özad Elektrotechniek | Elektro-installatiebedrijf Rotterdam",
    description:
      "Gespecialiseerd in nieuwbouw, utiliteitsbouw, renovatie en brandveiligheid.",
    url: company.url,
  },
  verification: {
    google: "Hs0qGhdu36_bT7qCrFB75NnYhPWvxPXfn5iCbKRLGHQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${inter.variable} ${interExt.variable} ${anton.variable} ${antonExt.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {/* Without JavaScript nothing fades in or counts up: show it all. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<style>${NO_SCRIPT_CSS}</style>`,
          }}
        />
        <SmoothScroll>
          <MotionPreferences>
            <ScrollToTop />
            {/* First stop for the Tab key: skips the menu. */}
            <a
              href="#inhoud"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
            >
              Naar de inhoud
            </a>
            <header>
              <Navbar />
            </header>
            <main id="inhoud" tabIndex={-1} className="grow outline-none">
              {children}
            </main>
            <footer className="bg-neutral-900">
              <FadeIn>
                <Footer />
              </FadeIn>
            </footer>
          </MotionPreferences>
        </SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
