/**
 * The home page "Onze diensten" section and the "Onze werkwijze" steps
 * (Over ons page). Add, remove or reorder entries freely: the layout and
 * the step numbers follow. See README, "Updating content".
 *
 * Status of the copy (docs/client-decisions.md): the Renovatie text and the
 * five steps are the client's; the Woningbouw and Utiliteitsbouw
 * descriptions are provisional drafts awaiting client approval.
 */

/** Section heading, and the anchor the footer links to (/#diensten). */
export const servicesSection = {
  id: "diensten",
  heading: "Onze diensten",
};

export type Service = {
  title: string;
  description: string;
  /** Optional list of activities under the description. */
  items?: string[];
};

export const services: Service[] = [
  {
    title: "Woningbouw",
    // Draft, awaiting client approval; activities to come from the client.
    description:
      "Elektrotechnische installaties voor nieuwbouwwoningen en appartementencomplexen.",
  },
  {
    title: "Utiliteitsbouw",
    // Draft, awaiting client approval; activities to come from the client.
    description:
      "Elektrotechnische installaties voor bedrijfs- en utiliteitsgebouwen.",
  },
  {
    title: "Renovatie",
    description:
      "Het vernieuwen, uitbreiden en vervangen van elektrotechnische installaties in bestaande woningen.",
    items: [
      "Elektrotechnische renovatie van woningen.",
      "Badkamer-, keuken- en toiletrenovatie (BKT).",
      "Uitbreiden en/of nieuw plaatsen van meterkasten.",
      "Aanleggen van nieuwe elektrotechnische installaties na sloopwerkzaamheden.",
    ],
  },
];

export const processSection = {
  heading: "Onze werkwijze",
};

/** The steps in order; they are numbered 01, 02, … automatically. */
export const processSteps = [
  {
    title: "Advies en inventarisatie",
    description:
      "Wij brengen de scope, uitgangspunten en randvoorwaarden in kaart.",
  },
  {
    title: "Calculatie en voorbereiding",
    description: "Werkbegroting, materiaalstaten, planning en logistiek.",
  },
  {
    title: "Realisatie",
    description:
      "Uitvoering met aandacht voor veiligheid, kwaliteit en samenwerking op de bouwlocatie.",
  },
  {
    title: "Testen en inbedrijfstelling",
    description:
      "Beproeven, instellen en gecontroleerd in bedrijf nemen van installaties.",
  },
  {
    title: "Oplevering en nazorg",
    description: "Documentatie, overdracht, garantie en service na oplevering.",
  },
];
