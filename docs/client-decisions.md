# Open client decisions

Items waiting for the client. Last updated: 18 December 2026.

## 1. Onze werkwijze (built, Over ons page)

Built in Phase 4C as a numbered list of the five steps the client supplied, on the Over ons page between the text and the photos ("Ontwerp en engineering" left out, as asked). The steps and their wording are the client's, unchanged; they are in `content/services.ts` (`processSteps`).

Open:

- **Heading.** "Onze werkwijze" is our choice. Confirm or give another.
- **"Both process sections".** The client's request mentioned two process sections; the site had none. It now has one. Ask whether the steps should also appear elsewhere (the component can be placed on any page).

## 2. Onze diensten (built, home page, partly draft copy)

Built in Phase 4C on the home page, after the "Gespecialiseerd in…" block and before "Uitgelicht project": three text-only blocks (Woningbouw, Utiliteitsbouw, Renovatie). The footer's "Diensten" column links to it ("Onze diensten", `/#diensten`). Content in `content/services.ts` (`services`).

Status of the copy:

- **Renovatie**: the client's description and four activities, unchanged.
- **Woningbouw** (draft, not approved): "Elektrotechnische installaties voor nieuwbouwwoningen en appartementencomplexen."
- **Utiliteitsbouw** (draft, not approved): "Elektrotechnische installaties voor bedrijfs- en utiliteitsgebouwen."

Needed from the client:

- Approval of, or replacement for, the two draft descriptions.
- Activities for Woningbouw and Utiliteitsbouw, if they want lists like Renovatie's. Without them those two blocks show only their description.
- **Brandveiligheid.** The home heading and the site's description name brandveiligheid as a specialism; it is not one of the three services. Left unchanged: is it a separate service (then: description and activities), part of another, or should the heading change?
- **Heading.** "Onze diensten" is our choice. Confirm or give another.
- **Photos (optional).** The blocks are text-only, as agreed. If the client wants a photo per service, they supply one of their own work for each; no stock or unrelated project photos.

## 3. Certification band (removed, may return)

A scrolling band of the GPI, SBB ("Wij leiden vakmensen op") and VCA logos was built below the home page hero in Phase 4 and removed again after review (Phase 4B). The logos remain in the footer and in `content/site.ts` (`certificates`); the removed component is in the git history (commit a693bf4, `components/sections/certificates-band.tsx`).

Open if the band returns:

- **Placement.** Below the hero, inside the hero, or after the "Gespecialiseerd in…" section.
- **SBB logo quality.** The file is 109×109 px and looks slightly soft on high-resolution screens (also in the footer). Needed: the official SBB "Erkend leerbedrijf" logo at 400 px or more (or SVG), from the client or SBB. Do not download an unofficial copy.
- **Colour and heading.** Grey like the footer, or full colour; a visible heading only with wording the client approves.

## 4. Contact form sender (waiting on domain verification)

Emails are sent from Resend's test address (`onboarding@resend.dev`) to the current recipient. Once the client's domain is verified in Resend, move the sender and recipient to environment variables and use a sender on the client's domain. Unchanged until then.
