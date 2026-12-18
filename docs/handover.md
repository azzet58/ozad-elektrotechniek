# Handover: structure, content and layout

A practical guide to the codebase after the refactoring (phases 0–4C). For running the tests and approving visual changes, see the README, "Testing".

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
lib/                  Small helpers: page metadata, desktop check, class merging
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

Texts can be longer or shorter than now: sections grow with their content, and lists (figures, vacancies, text blocks, photos, logos, projects, services, steps) accept any number of items.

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
- **Animations**: `components/animations/`. Visitors who ask their system for reduced motion get fade-ins without the upward movement (`components/animations/motion-preferences.tsx`).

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
- Change a figure: edit `value` (a number, no dots), `suffix` (`+`, `%` or `""`) or `label`. Add a figure by copying a line; remove one by deleting its line. Four figures fill the row neatly on tablets; any number works.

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
git checkout claude/great-mendel-7mejs7
npm ci
npm run dev
```

Open http://localhost:3000. Changes to files appear immediately. The contact form only sends with `RESEND_API_KEY` set; without it, it shows an error, which is expected locally.

To check the production build as visitors get it:

```bash
npm run build
npm run start
```

**Online preview without touching production**: Vercel builds every commit pushed to this branch as a separate Preview deployment. Find its address on GitHub: open the branch's latest commit, then the Vercel check ("Details"), or the repository's "Deployments" list (environment "Preview"). The live site (www.ozadelektrotechniek.nl) is built only from `main`, so previews never change it. Vercel may ask you to log in to see a preview.

## 8. Making temporary changes and reverting them

Locally (nothing is published until you commit and push):

```bash
git status                       # which files you changed
git diff                         # what you changed
git restore content/home.ts      # undo the changes to one file
git restore .                    # undo all uncommitted changes
```

To keep an experiment aside: `git stash` (put away), `git stash pop` (bring back), `git stash drop` (discard).

To try something larger, make a separate branch: `git switch -c try-something`; go back with `git switch claude/great-mendel-7mejs7`, and delete it with `git branch -D try-something`.

A pushed commit can be undone with `git revert <commit>`, which adds a commit that reverses it and keeps the history. Pushing to this branch creates a new preview, never a production deployment.

## 9. Limitations and fragile areas

- **Legal texts** (disclaimer, privacy statement) are in their page files, with links written in the text. Edit carefully, or ask a developer.
- **Content inconsistency for the client**: the About Us text and the Over ons page say "meer dan 1000 woningen", the figures say 2.000+. Not changed; it is the client's text.
- **Careers photo `alt`** is "Over Özad Elektrotechniek", which does not describe the photo. A content choice; change it in `content/home.ts`.
- **Project carousel** (home): cards have fixed widths on desktop (500px, 1024px from 2xl) so the row can slide sideways while scrolling; it is tuned for three projects. More projects work, but the last may not fully slide into view.
- **About and vacancies blocks**: from tablet/desktop the photo's height follows the text beside it, so a very short text gives a short photo.
- **Four or more services** between 1024 and 1279px: three fit in a row, so a fourth sits alone on the next row. From 1280px four fit in one row. A content-only change; if it matters, adjust the column width in `services.tsx`.
- **Six or more process steps** show as a list at every width (five is the most that stays readable in one row).
- **Logo strip**: logos need a transparent background and no empty margin around the logo, or they look smaller and off-centre; enter each file's size in pixels (`width`, `height`). The movement uses Motion (`SECONDS_PER_SET` in `components/sections/certificates-strip.tsx` sets the speed; lower is faster). For visitors who ask for reduced motion the logos stand still, with a button to start them. The visual tests cover the strip's look but not the moving logo row; its movement is tested in `tests/layout.spec.ts`.
- **Reduced motion** only covers the fade-ins and the logo strip. The parallax photo, the project carousel, the counting figures, the typing text and smooth scrolling still move.
- **Very long single words** in large headings break mid-word on narrow phones instead of overflowing.
- **Projects pagination** is not in the URL: after opening a project from page 2, going back shows page 1.
- **Map** on the contact page is a Google Maps embed of Rotterdam (third-party, not the exact address).
- **Contact form sender** is still Resend's test address until the domain is verified (see `docs/client-decisions.md`).
- **Open client decisions**: confirmation of the Woningbouw copy, Utiliteitsbouw activities, the role of brandveiligheid, the SBB logo quality: `docs/client-decisions.md`.
- **Visual tests** compare exact screenshots; run them in the Playwright Docker image (README) for reliable results. Locally `npm run start` logs 404s for Vercel's analytics scripts; they only exist on Vercel.
