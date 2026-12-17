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
- Framer Motion animations
- Contact form with spam protection
- SEO optimized
- 90+ PageSpeed score on mobile and desktop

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

Approving an intended change (content edit, responsive fix):

```bash
npm run test:visual:update -- --grep "contact"   # only the pages you changed
```

Commit the updated `.png` and `.txt` files with the change. Reviewers see them as image and text diffs in the pull request. Anything not approved this way fails CI.

Production smoke test (URLs, overflow, errors; no screenshots):

```bash
npm run test:visual:live
```

Other checks: `npm run typecheck`, `npm run lint`, `npm run format:check`. Lint and format report existing issues in older files; these are fixed during the refactor.

Notes:

- Screenshots disable `will-change` (`tests/screenshot.css`) so text renders the same on every run.
- Baselines were made on Linux (Ubuntu 24.04, Chromium from Playwright 1.63). Other systems render text slightly differently, so compare on Linux or in CI.
