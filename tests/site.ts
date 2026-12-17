import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Page, TestInfo } from "@playwright/test";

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

/** Pages that get screenshots: every page type plus three project variants. */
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

export const VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 414, height: 896 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

const ASSET_DIR = path.join(__dirname, "__screenshots__", "assets");

// next/font files: /_next/static/media/<font+subset id>-<flags>.<hash>.woff2
const FONT_URL = /\/_next\/static\/media\/([0-9a-f]+)-[^/]*\.woff2$/;
// next/image variants: /_next/image?url=<source>&w=<width>&q=<quality>
const IMAGE_URL = /\/_next\/image\?/;

/** Stable file name for an asset: same font, or same image variant. */
function assetKey(url: string): string | undefined {
  const fontId = url.match(FONT_URL)?.[1];
  if (fontId) return `font-${fontId}.woff2`;
  if (IMAGE_URL.test(url)) {
    const { pathname, search } = new URL(url);
    const hash = createHash("sha1")
      .update(pathname + search)
      .digest("hex");
    return `image-${hash}`;
  }
}

/**
 * Make the local build render with exactly the font and image bytes the live
 * site uses, so screenshots differ only when the code changes.
 *
 * - next/font downloads Google Fonts at build time, so a fresh build can get
 *   a newer font version than the one live was built with.
 * - Live images are resized by Vercel's optimizer, local ones by sharp, which
 *   gives slightly different pixels in every photo.
 *
 * The baseline run saves live's files; the local run serves those for the
 * same font or the same image variant (source, width, quality). Requests for
 * anything else, such as a new image or size, go to the local server as usual.
 */
async function pinAssets(page: Page, testInfo: TestInfo) {
  if (testInfo.project.name === "baseline") {
    fs.mkdirSync(ASSET_DIR, { recursive: true });
    page.on("response", async (response) => {
      const key = assetKey(response.url());
      if (!key || response.status() !== 200) return;
      const file = path.join(ASSET_DIR, key);
      if (fs.existsSync(file)) return;
      const body = await response.body();
      // Type first: the body file's presence means "complete".
      fs.writeFileSync(`${file}.type`, response.headers()["content-type"]);
      fs.writeFileSync(file, body);
    });
    return;
  }

  const pinned = (url: URL) =>
    FONT_URL.test(url.href) || IMAGE_URL.test(url.href);
  await page.route(pinned, (route) => {
    const file = path.join(ASSET_DIR, assetKey(route.request().url())!);
    if (!fs.existsSync(file)) return route.continue();
    return route.fulfill({
      path: file,
      contentType: fs.readFileSync(`${file}.type`, "utf8"),
    });
  });
}

/**
 * Remove things that make screenshots non-deterministic or are irrelevant:
 * Vercel analytics scripts, the hero video (the poster image shows instead)
 * and font/image byte differences between live and local builds.
 */
export async function blockNoise(page: Page, testInfo: TestInfo) {
  await page.route("**/_vercel/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: "" }),
  );
  await page.route("**/*.mp4", (route) => route.abort());
  await pinAssets(page, testInfo);
}

/**
 * Bring the page into its "fully seen" state: scroll through it so every
 * scroll-triggered animation runs, wait for images and counters, then go back
 * to the top so scroll-linked effects (parallax, hero title) are at rest.
 */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const step = Math.max(200, Math.floor(window.innerHeight / 2));
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await wait(80);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await wait(300);
  });

  await page.waitForFunction(() =>
    Array.from(document.images).every((img) => img.complete),
  );
  await page.evaluate(() => document.fonts.ready);

  // Counters run for 2s, fade-ins up to ~1.8s (incl. delays).
  await page.waitForTimeout(2500);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
}
