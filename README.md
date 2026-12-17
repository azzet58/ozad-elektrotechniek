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

Visual regression and layout checks compare a local production build against the live site.

```bash
npm run build
npm run test:visual:baseline   # screenshots + text of the live site
npm run test:visual            # compare the local build against them
npx playwright show-report     # review differences
```

- 11 pages × 9 widths (320–2560px): full-page screenshots plus an exact text-and-links snapshot.
- Layout checks: every URL returns 200, no horizontal overflow, no console errors.
- Baselines are stored in `tests/__screenshots__/` (gitignored) and recreated from live on each run, also in CI on every pull request.
- Live fonts and images are reused for the local run, so screenshots only differ when the code changes. See `tests/site.ts`.
- Other checks: `npm run typecheck`, `npm run lint`, `npm run format:check`. Lint and format currently report existing issues in older files; these are fixed during the refactor.
