/**
 * Company details, navigation and footer links used across the site.
 * Change them here; every page picks them up. See README, "Updating content".
 */

import { servicesSection } from "@/content/services";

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
    links: [
      { title: "Onze diensten", href: `/#${servicesSection.id}` },
      { title: "Alle vacatures", href: "/vacatures" },
    ],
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

/** Certification and training logos: the strip below the home page hero and
 * the footer. Files in public/images/logos/certificates/, without empty
 * margins; `width` and `height` are the file's size in pixels. The list may
 * be empty (`[]`): the strip and the footer's logo row are then left out. */
export const certificates: {
  alt: string;
  src: string;
  width: number;
  height: number;
}[] = [
  {
    alt: "GPI",
    src: "/images/logos/certificates/gpi.webp",
    width: 800,
    height: 448,
  },
  {
    alt: "SBB: Wij leiden vakmensen op, erkend leerbedrijf",
    src: "/images/logos/certificates/sbb.webp",
    width: 109,
    height: 109,
  },
  {
    alt: "VCA",
    src: "/images/logos/certificates/vca.webp",
    width: 799,
    height: 372,
  },
];
