/**
 * Company details, navigation and footer links used across the site.
 * Change them here; every page picks them up. See README, "Updating content".
 */

export const company = {
  name: "Özad Elektrotechniek",
  legalName: "Özad Elektrotechniek B.V.",
  url: "https://www.ozadelektrotechniek.nl",
  email: "info@ozadelektrotechniek.nl",
  phone: "+31 10 3220583",
  // Same number without spaces, for tel: and WhatsApp links.
  phoneLink: "+31103220583",
  whatsapp: "https://api.whatsapp.com/send?phone=31103220583",
  kvk: "94848181",
  btw: "NL866912459B01",
};

export type NavLink = {
  title: string;
  href: string;
  isButton?: boolean;
};

/** Main menu, desktop and mobile. `isButton` shows the link as a button. */
export const navLinks: NavLink[] = [
  { title: "Vacatures", href: "/vacatures" },
  { title: "Projecten", href: "/projecten" },
  { title: "Over ons", href: "/over-ons" },
  { title: "Neem contact op", href: "/contact", isButton: true },
];

/** Footer link columns, in display order. */
export const footerColumns = [
  {
    heading: "Diensten",
    links: [{ title: "Alle vacatures", href: "/vacatures" }],
  },
  {
    heading: "Projecten",
    links: [{ title: "Alle projecten", href: "/projecten" }],
  },
  {
    heading: "Özad Elektrotechniek",
    links: [
      { title: "Over ons", href: "/over-ons" },
      { title: "Contact", href: "/contact" },
    ],
  },
];

/** Links in the bottom row of the footer. */
export const legalLinks = [
  { title: "Disclaimer", href: "/disclaimer" },
  { title: "Privacyverklaring", href: "/privacyverklaring" },
];

/** Social media profiles in the footer. The icon is chosen by `network`. */
export const socialLinks = [
  {
    network: "linkedin",
    label: "Özad Elektrotechniek op LinkedIn",
    href: "https://linkedin.com/in/abdullah-aydemir-00a13a205/",
  },
  {
    network: "whatsapp",
    label: "Stuur ons een WhatsApp-bericht",
    href: company.whatsapp,
  },
  {
    network: "instagram",
    label: "Özad Elektrotechniek op Instagram",
    href: "https://instagram.com/ozadelektro",
  },
] as const;

/** Certification and training logos: in the footer and in the scrolling band
 * below the home page hero (files in public/images/logos/certificates/). */
export const certificates = [
  { alt: "GPI", src: "/images/logos/certificates/gpi-logo.webp" },
  {
    alt: "SBB: Wij leiden vakmensen op, erkend leerbedrijf",
    src: "/images/logos/certificates/sbb-logo.webp",
  },
  { alt: "VCA", src: "/images/logos/certificates/vca-logo.webp" },
];

/** Key figures on the home page; they count up when scrolled into view. */
export const stats = [
  { value: 2000, suffix: "+", label: "Woningen" },
  { value: 50, suffix: "+", label: "Medewerkers" },
  { value: 20, suffix: "+", label: "Opdrachtgevers" },
  { value: 15, suffix: "+", label: "Projecten per jaar" },
];
