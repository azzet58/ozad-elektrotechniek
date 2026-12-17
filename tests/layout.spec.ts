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
  }, testInfo) => {
    await blockNoise(page, testInfo);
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
    test(`${viewport.width}px`, async ({ page }, testInfo) => {
      await page.setViewportSize(viewport);
      await blockNoise(page, testInfo);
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

function collectErrors(page: Page, baseURL: string) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // Only our own origin; the map iframe and blocked media are not ours.
    const url = message.location().url;
    if (
      message.type() === "error" &&
      url.startsWith(baseURL) &&
      !url.endsWith(".mp4") &&
      // The 404 page's own 404 response is expected.
      !(url.includes(NOT_FOUND_ROUTE) && message.text().includes("404"))
    ) {
      errors.push(`${url}: ${message.text()}`);
    }
  });
  return errors;
}

test.describe("No console errors", () => {
  for (const viewport of [VIEWPORTS[1], VIEWPORTS[6]]) {
    test(`${viewport.width}px`, async ({ page, baseURL }, testInfo) => {
      await page.setViewportSize(viewport);
      await blockNoise(page, testInfo);
      const errors = collectErrors(page, baseURL!);

      for (const { path } of VISUAL_PAGES) {
        if (path === NOT_FOUND_ROUTE) continue; // covered by the test below
        await page.goto(path, { waitUntil: "networkidle" });
        await settle(page);
      }

      expect(errors).toEqual([]);
    });
  }

  test("404 page hydrates without errors", async ({
    page,
    baseURL,
  }, testInfo) => {
    // KNOWN BUG (also on live): app/not-found.tsx renders usePathname() in the
    // breadcrumb; the prerendered path differs from the browser path, causing
    // React hydration error #418. Fixed in Phase 3; remove test.fail() then.
    test.fail();
    await blockNoise(page, testInfo);
    const errors = collectErrors(page, baseURL!);
    await page.goto(NOT_FOUND_ROUTE, { waitUntil: "networkidle" });
    expect(errors).toEqual([]);
  });
});
