/**
 * The home page "Onze diensten" section and the "Onze werkwijze" steps
 * (Over ons page). Add, remove or reorder entries freely: the layout and
 * the step numbers follow. See README, "Updating content".
 *
 * Status of the copy (docs/client-decisions.md): all text is our own
 * wording, written at the client's request (18 December 2026). The
 * Woningbouw description and activities await final client confirmation;
 * Utiliteitsbouw activities follow when the client supplies them.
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
    // Description and activities await final client confirmation.
    description:
      "Wij verzorgen elektrotechnische installaties voor uiteenlopende woningbouwprojecten, van individuele nieuwbouwwoningen tot grootschalige appartementencomplexen. Daarbij richten wij ons op veilige, betrouwbare en functionele installaties die aansluiten bij de eisen van het project.",
    items: [
      "Aanleggen van complete elektrotechnische installaties in nieuwbouwwoningen.",
      "Realiseren van elektrische installaties in appartementencomplexen.",
      "Aanleggen van elektra, verlichting en aansluitpunten.",
      "Installeren en aansluiten van meterkasten en verdeelinrichtingen.",
    ],
  },
  {
    title: "Utiliteitsbouw",
    // Activities follow when the client supplies them.
    description:
      "Wij realiseren elektrotechnische installaties voor bedrijfspanden en andere utiliteitsgebouwen, afgestemd op de functie en behoeften van het gebouw.",
  },
  {
    title: "Renovatie",
    description:
      "Wij vernieuwen en moderniseren elektrotechnische installaties in bestaande woningen, afgestemd op de werkzaamheden en de toekomstige woonsituatie.",
    items: [
      "Vernieuwen van elektrische installaties in bestaande woningen.",
      "Aanpassen van installaties bij badkamer-, keuken- en toiletrenovaties (BKT).",
      "Uitbreiden of nieuw plaatsen van meterkasten.",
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
    title: "Inventarisatie en advies",
    description:
      "We bespreken de wensen, beoordelen de situatie en bepalen samen de uitgangspunten voor het project.",
  },
  {
    title: "Werkvoorbereiding en planning",
    description:
      "We brengen de kosten en benodigde materialen in kaart en stemmen de planning en logistiek af voor een goed voorbereide uitvoering.",
  },
  {
    title: "Uitvoering",
    description:
      "We realiseren de elektrotechnische installaties met oog voor veiligheid, kwaliteit en samenwerking op de bouwplaats.",
  },
  {
    title: "Controle en ingebruikname",
    description:
      "We testen de installaties, controleren de werking en stellen alles zorgvuldig in voor ingebruikname.",
  },
  {
    title: "Oplevering en service",
    description:
      "We verzorgen de overdracht en bijbehorende documentatie, maken duidelijke garantieafspraken en bieden ondersteuning na oplevering.",
  },
];
