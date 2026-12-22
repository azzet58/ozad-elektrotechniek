import { expect, test } from "@playwright/test";
import {
  FIGURES_ROW,
  LOGOS_ROW,
  SCREENSHOT_VIEWPORTS,
  VISUAL_PAGES,
  blockNoise,
  settle,
} from "./site";

// Full-page screenshots of the real site (real photos and fonts), plus the
// visible text and link targets, which catch small content changes such as
// a wrong digit in a phone number that a screenshot tolerance can miss.
for (const viewport of SCREENSHOT_VIEWPORTS) {
  test.describe(`${viewport.width}px`, () => {
    test.use({ viewport });

    for (const { name, path } of VISUAL_PAGES) {
      test(name, async ({ page }) => {
        await blockNoise(page);
        await page.goto(path, { waitUntil: "networkidle" });
        await settle(page);

        const content = await page.evaluate(() => {
          // Text hidden from screen readers is left out: animated copies
          // (letter-by-letter headings, counters, repeated figures and logos) have a
          // readable version next to them, which is recorded once.
          const hidden = document.createElement("style");
          hidden.textContent =
            '[aria-hidden="true"] { display: none !important; }';
          document.head.append(hidden);
          const rawText = document.body.innerText;
          hidden.remove();
          const text = rawText
            .replace(/[ \t]+/g, " ")
            .replace(/\n\s*\n+/g, "\n")
            .trim();
          const links = Array.from(document.querySelectorAll("a[href]")).map(
            (a) =>
              `${a.textContent?.trim() || a.getAttribute("aria-label") || "(no text)"} -> ${a.getAttribute("href")}`,
          );
          return [text, "--- links ---", ...links, ""].join("\n");
        });
        expect.soft(content).toMatchSnapshot(`${name}-${viewport.width}.txt`);

        await expect(page).toHaveScreenshot(`${name}-${viewport.width}.png`, {
          fullPage: true,
          // Third-party map tiles change over time; the figures and logos
          // move continuously (tested in layout.spec.ts).
          mask: [
            page.locator("iframe"),
            page.locator(FIGURES_ROW),
            page.locator(LOGOS_ROW),
          ],
        });
      });
    }
  });
}
