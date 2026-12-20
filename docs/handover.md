# Handover: structure, content and layout

A practical guide to the codebase after the refactoring (phases 0–6). For running the tests and approving visual changes, see the README, "Testing".

## 1. Codebase structure

```
app/                  Pages (Next.js App Router): one folder per URL
  layout.tsx          Shell of every page: fonts, menu, footer, smooth scrolling, site-wide SEO defaults
  globals.css         Tailwind setup, colours, fonts, content width (--container-site)
  fonts.ts, fonts/    Self-hosted Inter and Anton
  actions/contact.ts  Contact form: validation and sending through Resend
components/
  layout/             Menu, footer and the shared layout building blocks
  sections/           Home page sections, top to bottom
  projects/           Project card and the project list with pagination
  animations/         Fade-in, typing text, parallax photo, hero title
  ui/                 shadcn/ui base components (button, input, …) and the counter
content/              All editable text, photos, figures, projects and links
lib/                  Small helpers: page metadata, desktop and reduced-motion checks, class merging
public/               Images, video, icons
tests/                Playwright tests and approved screenshots
docs/                 This guide and the open client decisions
```

Pages and sections contain layout; `content/` contains what visitors read and see. Most edits only touch `content/`.

## 2. File map

| Page / part               | URL                  | Layout                                                                 | Text and images                                                                             |
| ------------------------- | -------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Menu                      | all pages            | `components/layout/navbar.tsx`                                         | `content/site.ts` (`navLinks`)                                                              |
| Footer                    | all pages            | `components/layout/footer.tsx`                                         | `content/site.ts` (`company`, `footerColumns`, `legalLinks`, `socialLinks`, `certificates`) |
| Home                      | `/`                  | `app/page.tsx` (order of sections)                                     | `content/home.ts`                                                                           |
| – Hero (video, title)     |                      | `components/sections/hero.tsx`                                         | `content/home.ts` (`hero`)                                                                  |
| – Certification logos     |                      | `components/sections/certificates-strip.tsx`                           | `content/site.ts` (`certificates`)                                                          |
| – About Us block, figures |                      | `components/sections/about.tsx`                                        | `content/home.ts` (`about`)                                                                 |
| – Onze diensten           | `/#diensten`         | `components/sections/services.tsx`                                     | `content/services.ts` (`servicesSection`, `services`)                                       |
| – Featured project        |                      | `components/sections/featured-project.tsx`                             | `content/projects.ts` (`featured: true`)                                                    |
| – Project carousel        |                      | `components/sections/projects-carousel.tsx`                            | `content/projects.ts` (`homeProjectSlugs`)                                                  |
| – Vacancies block         |                      | `components/sections/careers.tsx`                                      | `content/home.ts` (`careers`)                                                               |
| Over ons                  | `/over-ons`          | `app/over-ons/page.tsx`                                                | `content/pages.ts` (`aboutPage`)                                                            |
| – Onze werkwijze (steps)  |                      | `components/sections/process.tsx`                                      | `content/services.ts` (`processSection`, `processSteps`)                                    |
| Vacatures                 | `/vacatures`         | `app/vacatures/page.tsx`                                               | `content/pages.ts` (`vacanciesPage`)                                                        |
| Projecten                 | `/projecten`         | `components/projects/projects-list.tsx`                                | `content/projects.ts`                                                                       |
| Project page              | `/projecten/<slug>`  | `app/projecten/[project]/project-details.tsx`                          | `content/projects.ts`                                                                       |
| Contact                   | `/contact`           | `app/contact/contact-client.tsx`                                       | `content/pages.ts` (`contactPage`)                                                          |
| Disclaimer                | `/disclaimer`        | `app/disclaimer/page.tsx`                                              | in the page file                                                                            |
| Privacyverklaring         | `/privacyverklaring` | `app/privacyverklaring/page.tsx`                                       | in the page file                                                                            |
| Page not found            | any unknown URL      | `app/not-found.tsx`                                                    | `content/pages.ts` (`notFoundPage`)                                                         |
| Search/sharing tags       |                      | `lib/metadata.ts`, `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` | description per page in its `page.tsx`                                                      |

## 3. Where to update content

| What                                  | Where                                                                                                                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home page texts and headings          | `content/home.ts`                                                                                                                                                         |
| Subpage titles and texts              | `content/pages.ts`                                                                                                                                                        |
| Legal texts                           | `app/disclaimer/page.tsx`, `app/privacyverklaring/page.tsx`                                                                                                               |
| Images                                | Put the file in `public/images/…` and change the path (`src`) in the content file; `/images/x.webp` means `public/images/x.webp`. Give each image an `alt` describing it. |
| Key figures (stats)                   | `content/home.ts`, `about.stats`                                                                                                                                          |
| Services and work process steps       | `content/services.ts`: `services` (title, description, optional `items` list) and `processSteps` (title, description; numbered automatically)                             |
| Projects                              | `content/projects.ts` (see README, "Updating content")                                                                                                                    |
| Certification logos                   | `content/site.ts`, `certificates` (strip below the hero and footer); files in `public/images/logos/certificates/`                                                         |
| Phone, e-mail, KvK, BTW, social links | `content/site.ts`                                                                                                                                                         |
| Menu and footer links                 | `content/site.ts`                                                                                                                                                         |
| Search engine title and description   | the `pageMetadata({ … })` call at the top of each `app/<page>/page.tsx`                                                                                                   |

Texts can be longer or shorter than now: sections grow with their content. Lists accept more or fewer items, with these limits:

- **Figures, vacancies, text blocks, photos, logos**: any number. The figures' columns are set for five (two on phones, five in one row on tablets, three beside the photo on desktop); with another number, adjust the column classes in `about.tsx`. The logo strip repeats the logos as often as needed; with no logos the strip and the footer's logo row are left out.
- **Projects**: any number; the projects page shows nine per page. The home carousel shows the three projects in `homeProjectSlugs` (tuned for three; see section 9).
- **Services**: any number; four or more leave one alone on a row between 1024 and 1279px (section 9).
- **Steps**: up to five in one row from 1280px; six or more show as a list at every width.

## 4. Shared layout, spacing and responsive styles

- **Content width**: `app/globals.css`, `--container-site` (1700px) and `--container-site-wide` (2200px, home project blocks). Used by `Container` (`components/layout/container.tsx`), which also sets the side padding (16px on phones, 32px from 768px). Every page and section uses it, so everything lines up with the menu; the home About and vacancies blocks line up through `--site-edge` instead (below).
- **Photos running past the content width** (home About and vacancies block): these two sections are split into two halves of the window with CSS Grid. The text keeps to the content edge through `--site-edge` (`app/globals.css`); the photo fills its half to near the window edge, and its height follows the text. Both sections carry the `@container` class, which `--site-edge` measures against.
- **Subpage frame**: `PageLayout` in `components/layout/page-layout.tsx`: space below the menu and above the footer, content width, breadcrumb, title (h1) and the space under it (`textPage` for pages that are mainly text). `PageHeader` is the breadcrumb and title alone (used by the contact page, where the map runs full width).
- **Running text**: `Prose`, `ProseSection` and `ProseHeading` in `components/layout/prose.tsx`: centred column, text size and colour, heading style, and automatic styling of links and bullet lists.
- **Photo grid**: `ImageGrid` in `components/layout/image-grid.tsx` (Over ons, project pages).
- **Breakpoints** (Tailwind prefixes): `sm` 425px (custom, set in `app/globals.css`), `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px. Classes without a prefix apply to phones; a prefixed class applies from that width up, e.g. `text-4xl md:text-5xl 2xl:text-7xl`.
- **Colours and fonts**: blue is Tailwind's `blue-600`; headings use `font-heading` (Anton), body text Inter. Set in `app/globals.css` and `app/fonts.ts`.
- **Services and steps**: `services.tsx` places the services side by side from 1024px, as many columns as fit at about 256px each; below that they stack. `process.tsx` shows up to five steps in one row from 1280px; with six or more, or below 1280px, they form a numbered list with the full width for each description. The step component takes `dark` for black pages and can be placed on any page.
- **In-page links** (e.g. `/#diensten`): give the section an `id` and link to `/#<id>`. Smooth scrolling handles the jump and lands 96px below the top of the window (`ANCHOR_OFFSET` in `components/layout/smooth-scroll.tsx`, `scroll-padding-top` in `app/globals.css`; keep them equal).
- **Animations**: `components/animations/`. Visitors who ask their system for reduced motion (`lib/use-prefers-reduced-motion.ts`) get: fade-ins without the upward movement (`components/animations/motion-preferences.tsx`), normal mouse-wheel scrolling and instant jumps to in-page links, no parallax, a still project row that scrolls sideways by itself, final figures and whole headings straight away, and the hero video and logo strip standing still, each with a button to start them. Everyone else sees the full animations.
- **Keyboard focus**: a 2px blue outline, 2px outside the element, on every link, button and field (`app/globals.css`, end of file). Sections with a blue or dark background set `--focus-color` to white (see `careers.tsx` and the vacancy panel in `app/vacatures/page.tsx`). Two rules keep the outline visible:
  - A link around a block (a photo, a card, an icon) needs `block` (or `w-fit block`): Chromium browsers (Chrome, Edge, Opera) paint no outline around an inline link that wraps a block.
  - A container with `overflow-hidden` cuts off the outline of an element that touches its edge. Leave 4px room (see `-my-1 py-1` in `projects-carousel.tsx`).

  `tests/behaviour.spec.ts` ("Focus outline") checks in a real screenshot that the outline is painted on all four sides and has at least 3:1 contrast with the background beside it.

## 5. Example: updating the homepage About Us section

Open `content/home.ts` and find `about`:

```ts
export const about = {
  heading:
    "Gespecialiseerd in nieuwbouw, utiliteitsbouw, renovatie & brandveiligheid!",
  text: "Wij zijn Özad Elektrotechniek B.V, …",
  image: {
    src: "/images/about/over-ozad-elektrotechniek-1.webp",
    alt: "Over Özad Elektrotechniek",
  },
  stats: [
    { value: 2000, suffix: "+", label: "Woningen" },
    …
  ],
};
```

- Change the heading or text: edit the text between the quotes. Keep the quotes and the comma at the end.
- Change the photo: copy the new photo to `public/images/about/` (WebP or JPG, at least 1200px wide), then set `src` to `/images/about/<file name>` and describe the photo in `alt`.
- Change a figure: edit `value` (a number, no dots), `suffix` (`+`, `%` or `""`) or `label`. Add a figure by copying a line; remove one by deleting its line. The columns are set for five figures (`components/sections/about.tsx`); any number works, but a different number may need other column classes there.

Then check it with `npm run dev` (section 7). The photo's height follows the text, so a longer text makes the photo taller on desktop.

## 6. Example: adding a new section with the existing patterns

`components/sections/services.tsx` with `content/services.ts` is a real, small example of this pattern. The example below adds a short "Veelgestelde vragen" block to the home page; it only shows the pattern (it is not a planned section).

1. Add the content to `content/home.ts`:

   ```ts
   export const faq = {
     heading: "Veelgestelde vragen",
     items: [{ question: "Werken jullie in heel Nederland?", answer: "Ja, …" }],
   };
   ```

2. Create `components/sections/faq.tsx`, using `Container` for the width and the spacing and text sizes of the neighbouring sections:

   ```tsx
   import { Container } from "@/components/layout/container";
   import { FadeIn } from "@/components/animations/fade-in";
   import { faq } from "@/content/home";

   export default function Faq() {
     return (
       <section className="py-12 lg:py-24 2xl:py-36">
         <Container>
           <h2 className="mb-8 text-2xl font-bold md:text-3xl lg:mb-12 2xl:text-5xl">
             {faq.heading}
           </h2>
           <FadeIn>
             <div className="grid gap-8 md:grid-cols-2">
               {faq.items.map((item) => (
                 <div key={item.question}>
                   <h3 className="font-bold 2xl:text-2xl">{item.question}</h3>
                   <p className="font-medium text-neutral-500 2xl:text-2xl">
                     {item.answer}
                   </p>
                 </div>
               ))}
             </div>
           </FadeIn>
         </Container>
       </section>
     );
   }
   ```

3. Place it in `app/page.tsx`, e.g. `<Faq />` before `<Careers />`.

A new **subpage** follows the same idea: create `app/<address>/page.tsx` with `PageLayout`, put its text in `content/pages.ts`, use `Prose` for running text, and add the address to `app/sitemap.ts` (and to `navLinks` or `footerColumns` in `content/site.ts` if it needs a link). `app/over-ons/page.tsx` is a complete example.

After adding a section the visual tests fail on the changed pages until you approve the new screenshots (README, "Testing").

## 7. Running and previewing the development website

Requirements: Node.js 22 (the version CI uses) and Git.

```bash
git clone https://github.com/azzet58/ozad-elektrotechniek.git
cd ozad-elektrotechniek
npm ci
npm run dev
```

This gives `main`, the version on the live site. To look at work that is not merged yet, switch to its branch first: `git switch <branch>`.

Open http://localhost:3000. Changes to files appear immediately. The contact form only sends with `RESEND_API_KEY` set; without it, it shows an error, which is expected locally.

To check the production build as visitors get it:

```bash
npm run build
npm run start
```

**Online preview without touching production**: Vercel builds every commit pushed to a branch other than `main` as a separate Preview deployment. Find its address on GitHub: open the branch's latest commit, then the Vercel check ("Details"), or the repository's "Deployments" list (environment "Preview"). The live site (www.ozadelektrotechniek.nl) is built only from `main`, so previews never change it. Vercel may ask you to log in to see a preview.

## 8. Making temporary changes and reverting them

Locally (nothing is published until you commit and push):

```bash
git status                       # which files you changed
git diff                         # what you changed
git restore content/home.ts      # undo the changes to one file
git restore .                    # undo all uncommitted changes
```

To keep an experiment aside: `git stash` (put away), `git stash pop` (bring back), `git stash drop` (discard).

To try something larger, make a separate branch: `git switch -c try-something`; go back to the branch you were on with `git switch -`, and delete it with `git branch -D try-something`.

A pushed commit can be undone with `git revert <commit>`, which adds a commit that reverses it and keeps the history. Pushing to a branch other than `main` creates a new preview, never a production deployment.

## 9. Limitations and fragile areas

- **Legal texts** (disclaimer, privacy statement) are in their page files, with links written in the text. Edit carefully, or ask a developer.
- **Content inconsistency for the client**: the About Us text and the Over ons page say "meer dan 1000 woningen", the figures say 2.000+. Not changed; it is the client's text.
- **Careers photo `alt`** is "Over Özad Elektrotechniek", which does not describe the photo. A content choice; change it in `content/home.ts`.
- **Project carousel** (home): cards have fixed widths on desktop (500px, 1024px from 2xl) so the row can slide sideways while scrolling; it is tuned for three projects. More projects work, but the last may not fully slide into view. With reduced motion the row scrolls sideways by itself, so every project is reachable.
- **About and vacancies blocks**: from tablet/desktop the photo's height follows the text beside it, so a very short text gives a short photo.
- **Four or more services** between 1024 and 1279px: three fit in a row, so a fourth sits alone on the next row. From 1280px four fit in one row. A content-only change; if it matters, adjust the column width in `services.tsx`.
- **Six or more process steps** show as a list at every width (five is the most that stays readable in one row).
- **Logo strip**: logos need a transparent background and no empty margin around the logo, or they look smaller and off-centre; enter each file's size in pixels (`width`, `height`). The movement uses Motion: `SECONDS_PER_LOGO` in `components/sections/certificates-strip.tsx` sets the speed (lower is faster). The number of repeated sets is calculated from the logos, for screens up to 4400px wide (`MAX_SCREEN_WIDTH`); the logo sizes and gaps used for that (`LAYOUTS`) must match the classes in the same file. With reduced motion one set stands still in the centre; a set wider than a phone screen is then cut off at the sides. A browser that reports reduced motion shows this still version even if the visitor never chose it on purpose: Opera GX did so during testing (its own setting, or the operating system's "reduce animations"), while Chrome on the same computer showed the moving strip. That is the intended behaviour, not a defect; the play button starts the strip. The visual tests cover the strip's look but not the moving logo row; its movement is tested in `tests/layout.spec.ts`, the logos in `tests/behaviour.spec.ts`.
- **Hero video**: starts from code once the page knows the visitor's motion setting, a moment after loading (the still image shows until then). The button shows what the video really does: if the browser refuses to play it (e.g. power saving) or the file fails to load, the still image stays and the button offers "Start de video". Without JavaScript only the still image shows.
- **Without JavaScript**: text, photos and final figures show, but on phones the menu button does nothing (the footer links still work), and on light pages the menu text is white until the page has loaded.
- **Over ons fade-ins** appear one after another, 0.3 s apart, at most 1.2 s after the first (`MAX_DELAY` in `app/over-ons/page.tsx`).
- **Very long single words** in large headings break mid-word on narrow phones instead of overflowing.
- **Projects pagination** is not in the URL: after opening a project from page 2, going back shows page 1.
- **Map** on the contact page is a Google Maps embed of Rotterdam (third-party, not the exact address).
- **Contact form sender** is still Resend's test address until the domain is verified (see `docs/client-decisions.md`).
- **Contact form abuse**: the form has a hidden spam trap and server-side validation. Limiting how often one visitor can submit is a Vercel firewall rule, set up by hand (section 10); the site shows "Er is iets misgegaan. Probeer het later opnieuw." and keeps the text when the rule blocks a submission.
- **Security headers** (`next.config.ts`): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. There is no Content-Security-Policy: a strict one needs per-request nonces for Next.js's inline scripts, which would make every page dynamic instead of static.
- **Open client decisions**: confirmation of the Woningbouw copy, Utiliteitsbouw activities, the role of brandveiligheid, the SBB logo quality: `docs/client-decisions.md`.
- **Visual tests** compare exact screenshots; run them in the Playwright Docker image (README) for reliable results. Locally `npm run start` logs 404s for Vercel's analytics scripts; they only exist on Vercel.

## 10. Production configuration done by hand

### Rate limit for the contact form (Vercel firewall)

The contact form is a Next.js Server Action: a `POST` request to the page. Tested on this site:

- The action is not tied to `/contact`. On Vercel it runs for a `POST` to any existing page (`/over-ons`, `/projecten/...`); locally (`npm run start`) even for unknown addresses. A rule on the path `/contact` alone can be bypassed.
- It does not need the `Next-Action` header either: Next.js also accepts it as a plain form `POST` to `/contact` (the route for browsers without JavaScript; tested on a local build without an email key, so nothing was sent). A rule on that header can be bypassed too.

So the rule limits **every** `POST` to the site, except Vercel's own addresses.

**Turn the rule on only once the corrected application (with the contact form's 429 handling in `app/contact/contact-client.tsx`) is deployed to production.** Before that, a blocked submission breaks the page to the generic error screen and the visitor's text is lost.

In the Vercel dashboard: the project, then **Firewall**, then **Configure** (or **Rules**), then **New Rule**. Labels may differ slightly from these:

| Setting          | Value                                   |
| ---------------- | --------------------------------------- |
| Name             | Contact form rate limit                 |
| If               | **Method** equals `POST`                |
| And              | **Path** does not start with `/_vercel` |
| Then             | **Rate Limit**                          |
| Algorithm        | Fixed window                            |
| Time window      | 600 seconds (10 minutes)                |
| Request limit    | 5                                       |
| Key              | IP address                              |
| Follow-up action | Deny (answers 429)                      |

Why these values: a visitor needs one submission, a few at most after a typo or an error message; five in ten minutes leaves room for that and stops scripted bulk sending.

Why the `/_vercel` exception is safe: Vercel Analytics and Speed Insights send `POST` requests to `/_vercel/insights/...` and `/_vercel/speed-insights/...`; Vercel answers those itself, the site never sees them. Tested on the live site with harmless requests (an action ID that does not exist): a `POST` to any other `/_vercel/...` address gets the static 404 page and runs no action, and tricks such as `/_vercel/../contact` or `/_vercel/%2e%2e/contact` are answered with 404, 403 or 400, never by `/contact`. The site cannot have pages under `/_vercel` (folders starting with `_` are not routes in Next.js).

Effect on later changes: the rule counts every `POST` from one IP address together. Today the contact form is the only one (a normal visit sends no other `POST`). A future form, login, search or other Server Action shares the same five per ten minutes; review the rule (for example a separate rule per page, or a higher limit) before adding one.

Limits of a rate limit per IP address:

- People behind one shared address (an office, a school, some mobile networks) share the five submissions; a busy office could hit the limit. They see the error message, their text stays, and it works again after ten minutes.
- It slows down one sender, not a sender who changes address (VPNs, botnets). The hidden spam trap and the server-side checks still apply; a CAPTCHA would be the next step if spam gets through.
- It does not stop requests from reaching Vercel; blocked requests do not run the form or send email.

Expected behaviour: the first five `POST` requests in ten minutes from one IP address go through as now; further ones get a 429. The form then shows "Er is iets misgegaan. Probeer het later opnieuw.", keeps the visitor's text and shows no success message (tested in `tests/contact.spec.ts`).

Checking it without sending email:

1. Optionally start with the rule's action on **Log** to see what it would block, then switch to **Deny**.
2. On the live contact page, fill in the form with the phone number `abc`. The browser accepts it; the server rejects it ("Vul een geldig telefoonnummer in.") before anything is sent, but the request still counts for the rule.
3. Send it six times within ten minutes. The first five show the phone message; the sixth shows "Er is iets misgegaan. Probeer het later opnieuw.". The firewall's overview shows the blocked request.
4. Check that the site still works normally (pages, analytics in the Vercel dashboard), then wait ten minutes (or test from another network); the form works again.

Rate limiting in custom rules depends on the Vercel plan; check the plan's limits if the option is missing.

### Resend

Unchanged: the API key is `RESEND_API_KEY` in the Vercel project's environment variables. The sender and recipient stay as they are until the client's domain is verified (`docs/client-decisions.md`, item 4).
