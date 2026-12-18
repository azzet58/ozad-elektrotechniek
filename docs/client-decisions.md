# Open client decisions

Items waiting for the client. Nothing here is built yet. Last updated: 18 December 2026.

## 1. Process sections (pending)

The client asked to remove "Ontwerp en engineering" from "both process sections" and renumber the steps. The site has no process sections: not in the code, its history or the live site. The phrase appears nowhere.

Needed from the client:

- Do they want process sections added? If so, on which pages, and where on the page?
- Is there a design or example (another site, a mockup) they are referring to?

Copy the client supplied (keep for when this is decided):

1. **Advies en inventarisatie**: Wij brengen de scope, uitgangspunten en randvoorwaarden in kaart.
2. **Calculatie en voorbereiding**: Werkbegroting, materiaalstaten, planning en logistiek.
3. **Realisatie**: Uitvoering met aandacht voor veiligheid, kwaliteit en samenwerking op de bouwlocatie.
4. **Testen en inbedrijfstelling**: Beproeven, instellen en gecontroleerd in bedrijf nemen van installaties.
5. **Oplevering en nazorg**: Documentatie, overdracht, garantie en service na oplevering.

## 2. Renovatie service (pending)

The client asked to add Renovatie "alongside Woningbouw and Utiliteitsbouw wherever the service categories are presented". The site has no service categories. "Nieuwbouw, utiliteitsbouw, renovatie & brandveiligheid" appears only in the home page heading and the site's meta description.

Needed from the client:

- Do they want a services section? If so, where?
- Descriptions and activities for Woningbouw and Utiliteitsbouw (only Renovatie has copy).

Copy the client supplied for Renovatie:

> Het vernieuwen, uitbreiden en vervangen van elektrotechnische installaties in bestaande woningen.
>
> - Elektrotechnische renovatie van woningen.
> - Badkamer-, keuken- en toiletrenovatie (BKT).
> - Uitbreiden en/of nieuw plaatsen van meterkasten.
> - Aanleggen van nieuwe elektrotechnische installaties na sloopwerkzaamheden.

## 3. Certification band (removed, may return)

A scrolling band of the GPI, SBB ("Wij leiden vakmensen op") and VCA logos was built below the home page hero in Phase 4 and removed again after review (Phase 4B). The logos remain in the footer and in `content/site.ts` (`certificates`); the removed component is in the git history (commit a693bf4, `components/sections/certificates-band.tsx`).

Open if the band returns:

- **Placement.** Below the hero, inside the hero, or after the "Gespecialiseerd in…" section.
- **SBB logo quality.** The file is 109×109 px and looks slightly soft on high-resolution screens (also in the footer). Needed: the official SBB "Erkend leerbedrijf" logo at 400 px or more (or SVG), from the client or SBB. Do not download an unofficial copy.
- **Colour and heading.** Grey like the footer, or full colour; a visible heading only with wording the client approves.

## 4. Contact form sender (waiting on domain verification)

Emails are sent from Resend's test address (`onboarding@resend.dev`) to the current recipient. Once the client's domain is verified in Resend, move the sender and recipient to environment variables and use a sender on the client's domain. Unchanged until then.
