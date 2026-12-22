import { expect, test, type Page } from "@playwright/test";
import { stats } from "../content/home";
import { certificates } from "../content/site";
import {
  NOT_FOUND_ROUTE,
  PROJECT_ROUTES,
  STATIC_ROUTES,
  VIEWPORTS,
  FIGURES_ROW,
  LOGOS_ROW,
  STATS_BAND,
  VISUAL_PAGES,
  blockNoise,
  settle,
} from "./site";

// Everything in this file uses normal rendering: real fonts and photos,
// no screenshot CSS. Only analytics and the hero video are left out.

test.describe("URLs", () => {
  for (const path of [...STATIC_ROUTES, ...PROJECT_ROUTES]) {
    test(`${path} returns 200`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
    });
  }

  test("unknown page returns 404", async ({ request }) => {
    const response = await request.get(NOT_FOUND_ROUTE);
    expect(response.status()).toBe(404);
  });

  test("all internal links on the home page resolve", async ({
    page,
    request,
  }) => {
    await blockNoise(page);
    await page.goto("/");
    const hrefs = await page.$$eval("a[href^='/']", (links) =>
      links.map((link) => link.getAttribute("href") as string),
    );
    for (const href of new Set(hrefs)) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
});

test.describe("No horizontal overflow", () => {
  for (const viewport of VIEWPORTS) {
    test(`${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await blockNoise(page);
      for (const { path } of VISUAL_PAGES) {
        await page.goto(path, { waitUntil: "networkidle" });
        const { scrollWidth, clientWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(scrollWidth, path).toBeLessThanOrEqual(clientWidth);
      }
    });
  }
});

/** Console errors, uncaught exceptions and failed requests on our origin. */
function collectProblems(page: Page, baseURL: string) {
  const problems: string[] = [];
  const ours = (url: string) => url.startsWith(baseURL);
  const expected404 = (url: string) => url.endsWith(NOT_FOUND_ROUTE);

  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    const url = message.location().url;
    if (
      message.type() === "error" &&
      ours(url) &&
      !url.endsWith(".mp4") &&
      !(expected404(url) && message.text().includes("404"))
    ) {
      problems.push(`console: ${url}: ${message.text()}`);
    }
  });
  page.on("response", (response) => {
    const url = response.url();
    if (ours(url) && response.status() >= 400 && !expected404(url)) {
      problems.push(`HTTP ${response.status()}: ${url}`);
    }
  });
  page.on("requestfailed", (request) => {
    const url = request.url();
    // Next.js cancels link prefetches (?_rsc=) when the page navigates away.
    const cancelledPrefetch =
      url.includes("_rsc=") &&
      request.failure()?.errorText === "net::ERR_ABORTED";
    if (ours(url) && !url.endsWith(".mp4") && !cancelledPrefetch) {
      problems.push(`failed: ${url} (${request.failure()?.errorText})`);
    }
  });
  return problems;
}

/** Every image decoded and both brand fonts in use. */
async function assetProblems(page: Page) {
  return page.evaluate(() => {
    const problems = Array.from(document.images)
      .filter((img) => !(img.complete && img.naturalWidth > 0))
      .map((img) => `image not loaded: ${img.currentSrc || img.src}`);
    for (const family of ["Inter", "Anton"]) {
      const faces = Array.from(document.fonts).filter(
        (face) =>
          face.family.replace(/["']/g, "").toLowerCase() ===
          family.toLowerCase(),
      );
      if (!faces.some((face) => face.status === "loaded")) {
        problems.push(`font not loaded: ${family}`);
      }
    }
    return problems;
  });
}

test.describe("Normal rendering", () => {
  for (const viewport of [VIEWPORTS[1], VIEWPORTS[6]]) {
    test(`assets load, no errors, ${viewport.width}px`, async ({
      page,
      baseURL,
    }) => {
      await page.setViewportSize(viewport);
      await blockNoise(page);
      const problems = collectProblems(page, baseURL!);

      for (const { path } of VISUAL_PAGES) {
        if (path === NOT_FOUND_ROUTE) continue; // covered by the test below
        await page.goto(path, { waitUntil: "networkidle" });
        await settle(page);
        for (const problem of await assetProblems(page)) {
          problems.push(`${path}: ${problem}`);
        }
      }

      expect(problems).toEqual([]);
    });
  }

  test("404 page hydrates without errors", async ({ page, baseURL }) => {
    await blockNoise(page);
    const problems = collectProblems(page, baseURL!);
    await page.goto(NOT_FOUND_ROUTE, { waitUntil: "networkidle" });
    expect(problems).toEqual([]);
  });
});

test.describe("Moving figures and logos", () => {
  // Left edge of a row's first item; changes only while the row moves.
  const left = (page: Page, row: string) =>
    page
      .locator(`${row} li`)
      .first()
      .evaluate((li) => li.getBoundingClientRect().left);
  const positions = async (page: Page) => ({
    figures: await left(page, FIGURES_ROW),
    logos: await left(page, LOGOS_ROW),
  });

  async function open(page: Page) {
    await blockNoise(page);
    await page.goto("/", { waitUntil: "networkidle" });
    // The section, not a row: Playwright waits for a still element.
    await page.locator(STATS_BAND).scrollIntoViewIfNeeded();
    // Mouse away from the section, so hovering does not pause it.
    await page.mouse.move(0, 0);
  }

  test("move in opposite directions; one button and hovering pause both", async ({
    page,
  }) => {
    await open(page);
    const button = page.getByRole("button", { name: "Pauzeer de animatie" });
    await expect(button).toHaveCount(1);
    // Past the first frame, in which the figures' row takes its place one
    // set to the left.
    await page.waitForTimeout(300);

    const start = await positions(page);
    await page.waitForTimeout(1500);
    const moved = await positions(page);
    expect(moved.figures).toBeGreaterThan(start.figures + 2);
    expect(moved.logos).toBeLessThan(start.logos - 2);

    await button.click();
    const paused = await positions(page);
    await page.waitForTimeout(1000);
    expect(await positions(page)).toEqual(paused);

    await page.getByRole("button", { name: "Start de animatie" }).click();
    await page.waitForTimeout(1000);
    const resumed = await positions(page);
    // On from where they stopped: no jump or reset.
    expect(resumed.figures).toBeGreaterThan(paused.figures);
    expect(resumed.figures).toBeLessThan(paused.figures + 30);
    expect(resumed.logos).toBeLessThan(paused.logos);
    expect(resumed.logos).toBeGreaterThan(paused.logos - 30);

    // Over the figures: both rows stop.
    const box = (await page.locator(STATS_BAND).boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + 40);
    await page.waitForTimeout(200);
    const hovered = await positions(page);
    await page.waitForTimeout(1000);
    expect(await positions(page)).toEqual(hovered);
  });

  test("stand still with reduced motion until started", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page);
    await expect(page.locator(`${FIGURES_ROW} li:visible`)).toHaveCount(
      stats.length,
    );
    await expect(page.locator(`${LOGOS_ROW} li:visible`)).toHaveCount(
      certificates.length,
    );

    const start = await positions(page);
    await page.waitForTimeout(1500);
    expect(await positions(page)).toEqual(start);

    await page.getByRole("button", { name: "Start de animatie" }).click();
    await expect(
      page.getByRole("button", { name: "Pauzeer de animatie" }),
    ).toBeVisible();
    await page.waitForTimeout(300);
    const started = await positions(page);
    await page.waitForTimeout(1500);
    const moved = await positions(page);
    expect(moved.figures).toBeGreaterThan(started.figures + 2);
    expect(moved.logos).toBeLessThan(started.logos - 2);
  });
});
