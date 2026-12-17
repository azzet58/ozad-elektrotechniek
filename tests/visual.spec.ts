import { expect, test, type Page } from "@playwright/test";
import { VIEWPORTS, VISUAL_PAGES, blockNoise, settle } from "./site";

/**
 * Visible text plus every link target. Screenshots tolerate a little pixel
 * noise, so a single changed digit could slip through; this catches any
 * content or link change exactly.
 */
async function pageContent(page: Page) {
  return page.evaluate(() => {
    const text = document.body.innerText
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s*\n+/g, "\n")
      .trim();
    const links = Array.from(document.querySelectorAll("a[href]")).map(
      (link) => {
        const label =
          link.textContent?.trim() ||
          link.getAttribute("aria-label") ||
          "(no text)";
        return `${label} -> ${link.getAttribute("href")}`;
      },
    );
    return `${text}\n\n--- links ---\n${links.join("\n")}\n`;
  });
}

for (const viewport of VIEWPORTS) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport });

    for (const { name, path } of VISUAL_PAGES) {
      test(name, async ({ page }, testInfo) => {
        await blockNoise(page, testInfo);
        await page.goto(path, { waitUntil: "networkidle" });
        await settle(page);

        // Soft assertions: report both content and visual differences.
        expect
          .soft(await pageContent(page))
          .toMatchSnapshot(`${name}-${viewport.width}.txt`);

        await expect
          .soft(page)
          .toHaveScreenshot(`${name}-${viewport.width}.png`, {
            fullPage: true,
            // Third-party map tiles change over time.
            mask: [page.locator("iframe")],
          });
      });
    }
  });
}
