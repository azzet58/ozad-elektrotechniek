![Özad Elektrotechniek](./demo.png)

# Özad Elektrotechniek

Production client site for Özad Elektrotechniek - an electrician company.

## Live Site

[ozadelektrotechniek.nl](https://ozadelektrotechniek.nl)

## Built With

- Next.js
- Tailwind CSS
- TypeScript
- shadcn/ui
- Framer Motion
- Resend

## Features

- Fully responsive design
- Framer Motion animations, with a calmer version for visitors who ask their device for reduced motion
- Keyboard accessible (skip link, visible focus outline)
- Contact form with a hidden spam trap; rate limiting is a Vercel firewall rule (see [docs/handover.md](docs/handover.md), section 10)
- SEO optimized

## Updating content

Text, photos, figures and links live in `content/`. Edit, then check with `npm run dev`. A step-by-step guide with examples is in [docs/handover.md](docs/handover.md).

**Home page: `content/home.ts`**

- `hero`: the title on the video (`highlight` is shown in blue), video and still image.
- `about`: heading, text and photo.
- `stats`: the key figures below it, in a moving row, counted up once on scroll; any number of entries.
- `projectsSection`: headings of the project blocks. Which projects appear: `content/projects.ts`.
- `careers`: heading, button and photo of the blue vacancies block.

**Services and work process: `content/services.ts`**

- `services`: the "Onze diensten" blocks on the home page, in order. Each has a `title`, a `description` and optionally `items` (a bullet list). Add a service by copying an entry.
- `processSteps`: the "Onze werkwijze" steps on the Over ons page, numbered automatically in order.
- `servicesSection`, `processSection`: the headings; `servicesSection.id` is the anchor the footer links to (`/#diensten`).

**Subpages: `content/pages.ts`**

- `aboutPage` (Over ons): title, text blocks (`heading` plus `paragraphs`), photos.
- `vacanciesPage`: title and `vacancies`, one block per open position.
- `contactPage`, `projectsPage`, `notFoundPage`: titles and short texts.
- The legal pages (`app/disclaimer/page.tsx`, `app/privacyverklaring/page.tsx`) keep their text in the page file.

**Company details and links: `content/site.ts`**

- `company`: name, phone, email, WhatsApp link, KvK, BTW. Used in the footer, the vacancies page and the legal pages. `phone` is what visitors see; `phoneLink` is the same number without spaces, used for call links.
- `navLinks`: the main menu.
- `footerColumns`, `legalLinks`: footer links.
- `socialLinks`: footer icons (`linkedin`, `whatsapp` or `instagram`).
- `certificates`: certification and training logos, shown in the moving row below the key figures on the home page and in the footer. To add one, put the logo (official file, transparent background, no empty margin around it) in `public/images/logos/certificates/` and add `{ alt, src, width, height }`; `alt` says what the logo is, `width` and `height` are the file's size in pixels. The row adapts by itself: it repeats the logos as often as needed and keeps the same speed.

**Projects: `content/projects.ts`**

- Each project is one entry in `projects`, shown in that order. To add one, copy an entry and change it. Only `title`, `slug` and `image` are required.
- `slug` is the page address: `slug: "hat"` gives `/projecten/hat`. Do not change the slug of a published project; that breaks links and search results.
- Put photos in `public/images/projects/` and refer to them as `/images/projects/<file>.webp`.
- `featured: true` puts a project in the featured block on the home page. Give it to one project only.
- `homeProjectSlugs`: the three projects in the home page carousel, in order. A slug that does not exist stops the build with a message.
- Optional details (client, contractor, location, numbers, term, description) can be left out; the project page closes up around missing ones.

**Page titles and descriptions**: each page calls `pageMetadata({ title, description, path })` from `lib/metadata.ts`, which also sets the canonical URL and the title, description and image shown when the page is shared. Project pages share their own photo; other pages share `public/images/og-image.jpg` (hero photo with logo, 1200×630). `app/layout.tsx` adds " | Özad Elektrotechniek" to the title. Pages without a title, such as the home page, use the defaults in `app/layout.tsx`.

**Sitemap**: `app/sitemap.ts` lists the main pages and every project automatically. Add a new top-level page there.

**Layout**: subpages use `PageLayout` (`components/layout/page-layout.tsx`: spacing, content width, breadcrumb, title); running text uses `Prose` (`components/layout/prose.tsx`). The content width is set once in `app/globals.css` (`--container-site`).

After a content change the visual tests show the difference; approve it as described under Testing.

Open questions for the client (service copy, brandveiligheid, SBB logo, contact sender) are listed in [docs/client-decisions.md](docs/client-decisions.md).

## Testing

Playwright checks a local production build against approved baselines committed in `tests/__snapshots__/`.

```bash
npm run build
npm run test:visual          # compare the build with the approved baselines
npx playwright show-report   # see differences side by side
```

What is checked:

- 11 pages at 375, 768, 1440 and 1920px: a full-page screenshot with real photos and fonts, plus a text snapshot of the visible text and link targets.
- Every URL returns 200, unknown pages return 404, internal links work.
- No horizontal scrolling at 9 widths (320–2560px).
- Normal rendering: images and fonts load, no console errors or failed requests.
- Behaviour (`tests/behaviour.spec.ts`): mobile menu (Escape, resizing), projects pagination, the `/#diensten` link, skip link, focus outline painted and with enough contrast, normal and reduced motion, the hero video button when the browser refuses to play, the moving figures and logos (looping without gaps, logo proportions, other numbers of figures).
- Contact form: success, Resend errors (API error, unreadable answer, unreachable), server-side validation, the spam trap, a missing API key and a refused (rate-limited) request. Tests use a local mock of the Resend API (`tests/contact.spec.ts`), so no real email is sent. The test run starts two servers: port 3100 with a test key and port 3101 without one.

Text snapshots leave out text hidden from screen readers (`aria-hidden`), such as the letter-by-letter copies of animated headings; the readable version next to it is recorded once.

Screenshots depend on the browser and system fonts, so baselines are made and checked in the official Playwright image, which CI also uses. With Docker installed, on any OS:

```bash
docker run --rm --ipc=host -v "$PWD":/work -v /work/node_modules -v /work/.next -w /work \
  mcr.microsoft.com/playwright:v1.63.0-noble \
  bash -c "npm ci && npm run build && npm run test:visual"
```

Running `npm run test:visual` directly also works, but screenshots may differ slightly from the baselines outside that image.

Approving an intended change (content edit, responsive fix): run the same command with `npm run test:visual:update -- --grep "contact"` (only the pages you changed) as the last step. Commit the updated `.png` and `.txt` files with the change. Reviewers see them as image and text diffs in the pull request. Anything not approved this way fails CI. If CI fails on screenshots, the `playwright-report` artifact of the run shows expected, actual and diff images.

Production smoke test (URLs, overflow, errors; no screenshots):

```bash
npm run test:visual:live
```

Other checks, also run in CI: `npm run typecheck`, `npm run lint`, `npm run format:check` (fix with `npm run format`).

Notes:

- The contact form needs `RESEND_API_KEY` in the environment (set in Vercel). Without it, the form shows an error and the server logs `[contact] Not sent: RESEND_API_KEY is not set.`
- Fonts (Inter, Anton) are self-hosted in `app/fonts/` with their licences (SIL Open Font License). The Latin Extended files load only on pages that use such characters (e.g. Turkish ş, ğ, İ).
- Screenshots disable `will-change` (`tests/screenshot.css`) so text renders the same on every run.
- Screenshots allow 0.1% of pixels to differ. A small change, such as one added footer link, can stay under that; the text snapshots catch changed text and links.
- Windows: `.gitattributes` keeps LF line endings in every checkout, which the formatting check and the text snapshots need. A copy cloned before that file existed may still have CRLF files: clone it again (after pushing or saving your own changes).
- `tests/contact.spec.ts` runs its Resend mock on a fixed port (3199), so do not run it with `--repeat-each` and more than one worker.
- When upgrading `@playwright/test`, change the image version in `.github/workflows/ci.yml` and in the command above, and regenerate the baselines.
