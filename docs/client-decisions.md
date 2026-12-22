# Open client decisions

Items waiting for the client. Last updated: 19 December 2026. Technical corrections are not listed here; see `docs/handover.md`.

## 1. Onze werkwijze (built, Over ons page)

A numbered list of five steps on the Over ons page, between the text and the photos. Content in `content/services.ts` (`processSteps`); "Ontwerp en engineering" stays out.

The steps were rewritten in our own wording on 18 December 2026, at the client's request: part of the original reference text came from another installation company's website. Same five steps and order: Inventarisatie en advies, Werkvoorbereiding en planning, Uitvoering, Controle en ingebruikname, Oplevering en service. The client delegated placement to us; the current placement is approved.

## 2. Onze diensten (built, home page)

Three text-only blocks on the home page, after the "Gespecialiseerd in…" block and before "Uitgelicht project". The footer's "Diensten" column links to it (`/#diensten`). Content in `content/services.ts` (`services`). All descriptions and activities were rewritten in our own wording on 18 December 2026, at the client's request (see item 1). Placement delegated to us and approved.

Status of the copy:

- **Woningbouw: awaiting final client confirmation.** The longer description and the four activities are proposed copy (the client asked for a more extensive Woningbouw section):
  - Aanleggen van complete elektrotechnische installaties in nieuwbouwwoningen.
  - Realiseren van elektrische installaties in appartementencomplexen.
  - Aanleggen van elektra, verlichting en aansluitpunten.
  - Installeren en aansluiten van meterkasten en verdeelinrichtingen.
- **Utiliteitsbouw: activities pending.** The description is in place; the block shows no activity list until the client supplies the activities.
- **Renovatie**: rewritten description and four activities, covering the same work as the client's original list.

Needed from the client:

- Confirmation of, or changes to, the Woningbouw description and activities.
- Activities for Utiliteitsbouw.
- **Brandveiligheid.** The home heading and the site's description name brandveiligheid as a specialism; it is not one of the three services. Left unchanged: is it a separate service (then: description and activities), part of another, or should the heading change?
- **Photos (optional).** The blocks are text-only, as agreed. If the client wants a photo per service, they supply one of their own work for each; no stock or unrelated project photos.

## 3. Figures and certification logos (built, home page)

At the client's request (22 December 2026) the logo strip below the hero and the figures inside the About block were combined into one light grey section between the About block and "Onze diensten": the five figures and, directly beneath them without a divider, the GPI, SBB ("Wij leiden vakmensen op") and VCA logos in their own colours. After review both rows move slowly over the full width, in opposite directions: the figures from left to right, the logos from right to left. The figures count up once, when first scrolled into view.

One small pause button in the section's corner stops both rows, as does the mouse over the section. Visitors whose device asks for reduced motion see the figures and logos standing still, with a play button to start them. This also explains the stationary strip seen in Opera GX: that browser reported "reduced motion" (its own setting or the operating system's). It is the intended accessibility behaviour, not a defect. Only these three logos; the other certifications in the client's reference video were examples and are not on the site.

Open:

- **SBB logo quality.** The file is 109×109 px and looks slightly soft on high-resolution screens (home page and footer). Needed: the official SBB "Erkend leerbedrijf" logo at 400 px or more (or SVG), from the client or SBB. Do not download an unofficial copy.
- **Speed.** Matches the reference (about 75 seconds before a logo repeats, 25 seconds per logo). Easy to change if the client finds it too slow.

## 4. Contact form sender (waiting on domain verification)

Emails are sent from Resend's test address (`onboarding@resend.dev`) to the current recipient. Once the client's domain is verified in Resend, move the sender and recipient to environment variables and use a sender on the client's domain. Unchanged until then.

## 5. Other open points (no change made)

Resolved: the client confirmed 2.000 homes; the home text, the Over ons text and its search description now say "meer dan 2.000 woningen", matching the 2.000+ figure.

- **LinkedIn.** The footer icon links to a personal LinkedIn profile, not a company page (`content/site.ts`, `socialLinks`). Keep it, or use a company page?
- **Privacy statement and Google Maps.** The privacy statement says the site uses no cookies or similar techniques. The contact page embeds a Google Maps map, which loads from Google and can set Google's cookies, and the site uses Vercel Analytics and Speed Insights (no cookies, but visits are measured). The client should decide, with their privacy adviser if needed, whether to update the statement, load the map only after a click, or replace it with a static image and a link.
