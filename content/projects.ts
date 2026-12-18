/**
 * All projects, in the order they are shown on the site. To add a project,
 * copy an existing entry; see README, "Updating content".
 */

export type Project = {
  title: string;
  /** Last part of the URL: /projecten/<slug>. Never change a published one. */
  slug: string;
  /** Main photo, a path under public/. */
  image: string;
  /** Shown on the featured project block on the home page. One project. */
  featured?: boolean;
  /** For example "In uitvoering". */
  status?: string;
  /** Short intro; also the page's meta description. */
  description?: string;
  contractor?: string;
  client?: string;
  homes?: number;
  apartments?: number;
  /** Extra figures, e.g. { value: "60", label: "Appartementen" }. */
  stats?: {
    value?: string;
    label?: string;
  }[];
  location?: string;
  /** For example "2024 - heden". */
  term?: string;
  /** Text blocks on the project page, each with optional photos. */
  sections?: {
    heading?: string | null;
    paragraph?: string;
    list?: string[];
    images?: string[];
  }[];
};

export const projects: Project[] = [
  {
    title: "Canvas Living Brainpark",
    status: "In uitvoering",
    description: "Wij verzorgen gehele e- installatie.",
    contractor: "Waal",
    homes: 614,
    location: "Rotterdam",
    term: "2024 - heden",
    image:
      "/images/projects/canvas-living-brainpark/canvas-living-brainpark.webp",
    slug: "canvas-living-brainpark",
    sections: [
      {
        heading: "Onze opdracht",
        paragraph: "Het verzorgen van de 614 tunnels elektrische installatie",
        list: [
          "614 tunnel installaties (stortwanden)",
          "614 woningen draad trekken / aflassen",
          "353 woningen metalstud afwerken",
        ],
        images: [
          "/images/projects/canvas-living-brainpark/canvas-living-brainpark-2.webp",
          "/images/projects/canvas-living-brainpark/canvas-living-brainpark-3.webp",
        ],
      },
    ],
  },
  {
    title: "Corantijn",
    status: "In uitvoering",
    description:
      "Wij verzorgen de gehele elektrische installatie op dit project.",
    homes: 176,
    location: "Leiden",
    term: "2025 - heden",
    image: "/images/projects/corantijn.webp",
    slug: "corantijn",
    sections: [
      {
        heading: null,
        paragraph:
          "Aan de Paramaribo- en Corantijnstraat heeft Portaal drie portiekflats met 88 woningen in beheer. Portaal wil deze woningen slopen en hier minimaal 178 nieuwe huurappartementen voor terug bouwen. De huidige woningen zijn gebouwd in de jaren '60 en hebben constructieve gebreken. Ze zijn sterk verouderd. Op sommige punten (elektra, ventilatie, brandveiligheid) voldoen ze niet meer aan de huidige eisen. Ook is er geen lift aanwezig en kan de woonomgeving, door de sobere uitstraling van de flats, wel een flinke impuls gebruiken.",
      },
      {
        heading: "Duurzaamheid",
        paragraph:
          "Bij de ontwikkeling van de nieuwe huurappartementen ligt de focus op duurzaamheid en energie-efficiëntie. De nieuwe woningen worden uitgerust met moderne installaties zoals zonnepanelen, energiezuinige verwarmingssystemen en hoogwaardige isolatie. Hiermee wordt niet alleen voldaan aan de huidige milieueisen, maar dragen de appartementen ook bij aan een lagere energierekening voor bewoners en een kleinere ecologische voetafdruk. Dit sluit aan bij Portaal’s ambitie om toekomstbestendige en duurzame woonoplossingen te creëren.",
      },
    ],
  },
  {
    title: "Steegsche Velden",
    homes: 42,
    image: "/images/projects/steegsche-velden.webp",
    slug: "steegsche-velden",
  },
  {
    title: "Weegschaal Bilthoven",
    apartments: 36,
    image: "/images/projects/weegschaal-bilthoven.webp",
    slug: "weegschaal-bilthoven",
  },
  {
    title: "Ivoordreef",
    homes: 74,
    apartments: 233,
    image: "/images/projects/ivoordreef.webp",
    slug: "ivoordreef",
  },
  {
    title: "Pettemer Duynen",
    homes: 150,
    stats: [{ label: "Linnengebouw" }],
    image: "/images/projects/pettemer-duynen.webp",
    slug: "pettemer-duynen",
  },
  {
    title: "ODUM Merwede",
    stats: [
      { value: "779", label: "Appartementen" },
      { value: "147", label: "Appartementen (E&W)" },
    ],
    image: "/images/projects/odum-merwede.webp",
    slug: "odum-merwede",
    featured: true,
  },
  {
    title: "Lorentzhof",
    stats: [{ value: "60", label: "Appartementen (alleen ruwbouw)" }],
    image: "/images/projects/lorentzhof.webp",
    slug: "lorentzhof",
  },
  {
    title: "Nieuw Kralingen",
    status: "Opgeleverd",
    description:
      "Wij hebben o.a. een groot deel van de elektrische installatie verzorgd.",
    contractor: "Heijmans & Era contoure",
    homes: 93,
    location: "Rotterdam",
    term: "2022 - 2024",
    image: "/images/projects/nieuw-kralingen/nieuw-kralingen.webp",
    slug: "nieuw-kralingen",
    sections: [
      {
        heading: "Onze opdracht",
        paragraph:
          "Hierbij hebben wij de opdracht gekregen om de gehele elektrische installatie van 50 woningen met parkeergarage + autolift te verzorgen. Ook hebben we meegedraaid aan 43 koopwoningen.",
      },
    ],
  },
  {
    title: "SAWA",
    status: "In uitvoering",
    description:
      "Wij hebben de elektrische installatie van de modelwoningen gerealiseerd.",
    client: "ERA Contour & Nice Developers",
    homes: 93,
    location: "Rotterdam",
    term: "2023 - heden",
    image: "/images/projects/sawa.webp",
    slug: "sawa",
    sections: [
      {
        heading: "Onze opdracht",
        paragraph:
          "Hierbij hebben wij de elektrische installatie van modelwoningen mogen realiseren voor kopers. Ook zijn onze monteurs betrokken bij het project.",
      },
    ],
  },
  {
    title: "Duwboot 22",
    status: "In uitvoering",
    description:
      "Wij verzorgen o.a. de elektrische installatie van spotlampen en lichtrails.",
    contractor: "Dura Vermeer",
    location: "Utrecht",
    term: "2024 - heden",
    image: "/images/projects/duwboot-22.webp",
    slug: "duwboot-22",
    sections: [
      {
        heading: "Onze opdracht",
        list: [
          "350 spotlampen",
          "20 hanglampen",
          "Lichtrails voor de lampen",
          "Afgetakte lichtrails nalopen en corrigeren",
          "Kabels trekken",
        ],
      },
    ],
  },
  {
    title: "Oostzijderpark",
    homes: 53,
    image: "/images/projects/oostzijderpark.webp",
    slug: "oostzijderpark",
  },
  {
    title: "Hof Driekamp",
    homes: 40,
    image: "/images/projects/hof-driekamp.webp",
    slug: "hof-driekamp",
  },
  {
    title: "Thijmse Berg",
    homes: 31,
    image: "/images/projects/thijmse-berg.webp",
    slug: "thijmse-berg",
  },
  {
    title: "Spaarndammerstraat",
    homes: 10,
    image: "/images/projects/spaarndammerstraat.webp",
    slug: "spaarndammerstraat",
  },
  {
    title: "HAT",
    homes: 72,
    image: "/images/projects/hat.webp",
    slug: "hat",
  },
  {
    title: "Dura Vermeer Infra Utiliteit",
    image: "/images/projects/dvic.webp",
    slug: "dura-vermeer-infra-utiliteit",
  },
];

/**
 * The three projects in the home page carousel, by slug, in display order.
 * The other projects are on /projecten.
 */
export const homeProjectSlugs = [
  "canvas-living-brainpark",
  "corantijn",
  "steegsche-velden",
];

export function projectPath(project: Project) {
  return `/projecten/${project.slug}`;
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject() {
  return projects.find((project) => project.featured);
}

/** The home page carousel projects; a mistyped slug stops the build. */
export function getHomeProjects() {
  return homeProjectSlugs.map((slug) => {
    const project = getProject(slug);
    if (!project) {
      throw new Error(
        `homeProjectSlugs in content/projects.ts: no project with slug "${slug}".`,
      );
    }
    return project;
  });
}
