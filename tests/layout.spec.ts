import { expect, test, type Page } from "@playwright/test";
import {
  NOT_FOUND_ROUTE,
  PROJECT_ROUTES,
  STATIC_ROUTES,
  VIEWPORTS,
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
    // KNOWN BUG (also on live): app/not-found.tsx renders usePathname() in the
    // breadcrumb; the prerendered path differs from the browser path, causing
    // React hydration error #418. Fixed in Phase 3; remove test.fail() then.
    test.fail();
    await blockNoise(page);
    const problems = collectProblems(page, baseURL!);
    await page.goto(NOT_FOUND_ROUTE, { waitUntil: "networkidle" });
    expect(problems).toEqual([]);
  });
});
