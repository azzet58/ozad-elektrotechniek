import type { Page } from "@playwright/test";

/**
 * Current public URLs. These must keep working through the refactor:
 * changing this list means a URL changed, which needs a redirect.
 */
export const STATIC_ROUTES = [
  "/",
  "/projecten",
  "/over-ons",
  "/vacatures",
  "/contact",
  "/disclaimer",
  "/privacyverklaring",
];

export const PROJECT_ROUTES = [
  "/projecten/canvas-living-brainpark",
  "/projecten/corantijn",
  "/projecten/steegsche-velden",
  "/projecten/weegschaal-bilthoven",
  "/projecten/ivoordreef",
  "/projecten/pettemer-duynen",
  "/projecten/odum-merwede",
  "/projecten/lorentzhof",
  "/projecten/nieuw-kralingen",
  "/projecten/sawa",
  "/projecten/duwboot-22",
  "/projecten/oostzijderpark",
  "/projecten/hof-driekamp",
  "/projecten/thijmse-berg",
  "/projecten/spaarndammerstraat",
  "/projecten/hat",
  "/projecten/dura-vermeer-infra-utiliteit",
];

export const NOT_FOUND_ROUTE = "/deze-pagina-bestaat-niet";

/** Pages that get snapshots: every page type plus three project variants. */
export const VISUAL_PAGES: { name: string; path: string }[] = [
  { name: "home", path: "/" },
  { name: "projecten", path: "/projecten" },
  // Rich project: sections, list, gallery images.
  { name: "project-canvas", path: "/projecten/canvas-living-brainpark" },
  // Project with custom stats.
  { name: "project-odum", path: "/projecten/odum-merwede" },
  // Minimal project: title, image, homes only.
  { name: "project-hat", path: "/projecten/hat" },
  { name: "over-ons", path: "/over-ons" },
  { name: "vacatures", path: "/vacatures" },
  { name: "contact", path: "/contact" },
  { name: "disclaimer", path: "/disclaimer" },
  { name: "privacyverklaring", path: "/privacyverklaring" },
  { name: "not-found", path: NOT_FOUND_ROUTE },
];

/** Overflow and layout checks: every Tailwind tier and its tight edges. */
export const VIEWPORTS = [
  { width: 320, height: 568 }, // smallest phones
  { width: 375, height: 812 }, // common phone
  { width: 600, height: 960 }, // sm (425px in this project)
  { width: 768, height: 1024 }, // md: tablet
  { width: 1024, height: 768 }, // lg: small laptop
  { width: 1280, height: 800 }, // xl
  { width: 1440, height: 900 }, // common laptop
  { width: 1920, height: 1080 }, // 2xl: desktop
  { width: 2560, height: 1440 }, // wide desktop
];

/** Screenshot widths: phone, tablet, laptop, desktop. */
export const SCREENSHOT_VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

/**
 * Third-party and media noise, used in every test: Vercel analytics scripts
 * are stubbed and the hero video is not loaded (its poster image shows).
 */
export async function blockNoise(page: Page) {
  await page.route("**/_vercel/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: "" }),
  );
  await page.route("**/*.mp4", (route) => route.abort());
}

/**
 * Bring the page into its "fully seen" state: scroll through it so every
 * scroll-triggered animation runs, wait for images, fonts and counters, then
 * go back to the top so scroll-linked effects (parallax, hero title) rest.
 */
export async function settle(page: Page) {
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  const step = Math.max(200, Math.floor(page.viewportSize()!.height / 2));
  for (let y = 0; y <= height + step; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(80);
  }

  await page.waitForFunction(() =>
    Array.from(document.images).every((img) => img.complete),
  );
  await page.evaluate(() => document.fonts.ready);

  // Counters run for 2s, fade-ins up to ~1.8s (incl. delays).
  await page.waitForTimeout(2500);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
}

/** The figures and certification logos below "Over ons" on the home page. */
export const STATS_BAND = 'section[aria-label="Cijfers en certificeringen"]';

/** Its two moving rows: figures to the right, logos to the left. */
export const FIGURES_ROW = `${STATS_BAND} ul[aria-label="Cijfers"]`;
export const LOGOS_ROW = `${STATS_BAND} ul[aria-label="Certificeringen en erkenningen"]`;

/** Port of the Resend API mock used by tests/contact.spec.ts. */
export const RESEND_MOCK_PORT = 3199;

/** Port of a second test server without a Resend API key. */
export const NO_KEY_PORT = 3101;
