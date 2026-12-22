/**
 * Text and photos of the home page, section by section from top to bottom.
 * Change them here; the layout adapts to longer or shorter text.
 * Projects shown on the home page: content/projects.ts. Certification logos:
 * content/site.ts. See README, "Updating content".
 */

/** Video banner at the top. The `highlight` words are shown in blue. */
export const hero = {
  title: {
    before: "Uw",
    highlight: "Betrouwbare",
    after: "Partner in Stroom & Techniek",
  },
  video: "/videos/hero/hero-banner.mp4",
  // Still image shown until the video plays.
  poster: "/images/hero/hero-banner.webp",
};

/** "Over ons" block below the video. */
export const about = {
  heading:
    "Gespecialiseerd in nieuwbouw, utiliteitsbouw, renovatie & brandveiligheid!",
  text: "Wij zijn Özad Elektrotechniek B.V, een elektro-installatiebedrijf gevestigd in Rotterdam. Met jarenlange ervaring, meer dan 2.000 woningen gerealiseerd samen met onze top monteurs. Wij bieden passie voor techniek en betrouwbare en innovatieve oplossingen voor bedrijven.",
  image: {
    src: "/images/about/over-ozad-elektrotechniek-1.webp",
    alt: "Over Özad Elektrotechniek",
  },
};

/**
 * Key figures below "Over ons", above the certification logos (those are in
 * content/site.ts). They count up when scrolled into view. Any number works.
 */
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 2000, suffix: "+", label: "Woningen" },
  { value: 50, suffix: "+", label: "Medewerkers" },
  { value: 20, suffix: "+", label: "Opdrachtgevers" },
  { value: 20, suffix: "+", label: "Projecten" },
  { value: 15, suffix: "+", label: "Jaar actief" },
];

/** Headings of the two project blocks. */
export const projectsSection = {
  featuredHeading: "Uitgelicht project",
  heading: "Projecten",
  linkLabel: "Bekijk alle projecten",
};

/** Blue block at the bottom, linking to the vacancies page. */
export const careers = {
  heading: "Sluit jij je aan bij Özad familie?",
  buttonLabel: "Bekijk onze vacatures",
  buttonHref: "/vacatures",
  image: {
    src: "/images/services/uitnodiging-ozad-elektrotechniek.webp",
    alt: "Over Özad Elektrotechniek",
  },
};
