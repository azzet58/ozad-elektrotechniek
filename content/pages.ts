/**
 * Text and photos of the subpages. Search engine titles and descriptions
 * are in each page file (app/<page>/page.tsx); the legal pages (disclaimer,
 * privacyverklaring) keep their text in their page file. Projects:
 * content/projects.ts. See README, "Updating content".
 */

/** Over ons (/over-ons). */
export const aboutPage = {
  title: "Maak kennis met Özad Elektrotechniek",
  /** Text blocks in order: a heading and one or more paragraphs each. */
  sections: [
    {
      heading: "Focus op hoogwaardige diensten",
      paragraphs: [
        "Özad Elektrotechniek B.V. is opgericht met passie voor elektrische installaties, verlichtingssystemen en domotica oplossingen. Onze focus ligt op het leveren van hoogwaardige diensten en het bieden van op maat gemaakte oplossingen voor onze klanten. Met jarenlange ervaring en expertise zorgen wij voor betrouwbare en veilige elektrotechnische oplossingen. Ons team bestaat uit gepassioneerde professionals die streven naar perfectie in elk project dat we uitvoeren. Wij geloven in het leveren van kwaliteit en klanttevredenheid staat bij ons altijd voorop.",
      ],
    },
    {
      heading: "Ervaring die spreekt",
      paragraphs: [
        "We hebben inmiddels meer dan 2.000 woningen opgeleverd, en elk daarvan voelt als een belangrijk hoogtepunt. Het is bijzonder om te zien hoe onze klanten steeds weer tevreden zijn met het resultaat. Of het nu gaat om een compleet nieuwe elektrische installatie in een bedrijfspand of een slimme oplossing in een woning, we zetten ons altijd 100% in.",
        "Bij elk project leren we weer iets nieuws, en die ervaring nemen we mee naar de volgende uitdaging. Wat ons het meest trots maakt? Dat klanten ons blijven aanbevelen vanwege onze betrouwbaarheid, kwaliteit en persoonlijke aanpak. Voor ons draait het niet alleen om techniek, maar vooral om het creëren van oplossingen waar mensen écht blij van worden.",
      ],
    },
  ],
  /** Photos below the text, two side by side. */
  images: [
    {
      src: "/images/about/over-ozad-elektrotechniek-2.webp",
      alt: "Özad Elektrotechniek team aan het werk",
    },
    {
      src: "/images/about/over-ozad-elektrotechniek-3.webp",
      alt: "Özad Elektrotechniek team aan het werk",
    },
  ],
};

/** Vacatures (/vacatures). */
export const vacanciesPage = {
  title: "Sluit je aan bij de Özad familie",
  /**
   * Open positions, one block each (title on the left, photo on the
   * right). Each block has buttons to apply by WhatsApp, phone or e-mail.
   */
  vacancies: [
    {
      title: "Elektromonteur",
      image: {
        src: "/images/services/elektromonteur.webp",
        alt: "Elektromonteur bij Özad Elektrotechniek",
      },
    },
  ],
};

/** Contact (/contact). The form fields are in app/contact/contact-client.tsx. */
export const contactPage = {
  title: "Neem contact op",
  intro:
    "Heeft u vragen of wilt u meer informatie? Neem dan gerust contact met ons op via het contactformulier hieronder of via WhatsApp.",
};

/** Projecten (/projecten). */
export const projectsPage = {
  title: "Projecten",
};

/** Page shown for an address that does not exist. */
export const notFoundPage = {
  title: "Pagina niet gevonden",
  text: "Helaas, de pagina die u zocht is niet gevonden of beschikbaar.",
  linksIntro: "Ga direct naar:",
  links: [
    { title: "Home", href: "/" },
    { title: "Contact", href: "/contact" },
  ],
};
