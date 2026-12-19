import { expect, test, type Page } from "@playwright/test";
import { certificates } from "../content/site";
import { LOGO_STRIP_ROW, blockNoise } from "./site";

// Interaction checks against the local build only (the live smoke test runs
// tests/layout.spec.ts). Analytics and the hero video file are left out.

const MENU_BUTTON = 'button[aria-controls="mobile-menu"]';

test.describe("Mobile menu", () => {
  test.use({ viewport: { width: 430, height: 932 } });

  const pageLocked = (page: Page) =>
    page.evaluate(() => ({
      overflow: document.body.style.overflow,
      inert: document.querySelector("main")!.inert,
    }));

  test("opens, closes with Escape and returns focus", async ({ page }) => {
    await blockNoise(page);
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();
    expect(await pageLocked(page)).toEqual({ overflow: "hidden", inert: true });

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    await expect(page.locator(MENU_BUTTON)).toBeFocused();
    expect(await pageLocked(page)).toEqual({ overflow: "", inert: false });
  });

  test("closes and unlocks the page when the window grows to md", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-menu")).toBeVisible();

    // A tablet turned sideways: the desktop menu replaces the mobile one.
    await page.setViewportSize({ width: 932, height: 430 });
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
    expect(await pageLocked(page)).toEqual({ overflow: "", inert: false });
  });
});

test.describe("Projects pagination", () => {
  for (const viewport of [
    { width: 375, height: 812 },
    { width: 1440, height: 900 },
  ]) {
    test(`a new page starts at its first project, ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await blockNoise(page);
      await page.goto("/projecten", { waitUntil: "networkidle" });
      const projectLinks = page.locator('main a[href^="/projecten/"]');
      const firstOnPage1 = await projectLinks.first().getAttribute("href");

      await page.getByRole("button", { name: "2", exact: true }).click();

      await expect(projectLinks.first()).not.toHaveAttribute(
        "href",
        firstOnPage1!,
      );
      // The first project sits just below the navbar (96px).
      await expect
        .poll(() =>
          projectLinks
            .first()
            .evaluate((link) => Math.round(link.getBoundingClientRect().top)),
        )
        .toBe(96);
    });
  }
});

test.describe("Services anchor", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  async function expectHeadingBelowNavbar(page: Page) {
    const heading = page.getByRole("heading", { name: "Onze diensten" });
    await expect(page).toHaveURL(/\/#diensten$/);
    await expect
      .poll(() =>
        page
          .locator("#diensten")
          .evaluate((section) =>
            Math.round(section.getBoundingClientRect().top),
          ),
      )
      .toBe(96);
    await expect(heading).toBeInViewport();
    // Faded in: no ancestor is still (partly) transparent.
    await expect
      .poll(() =>
        heading.evaluate((element) => {
          let opacity = 1;
          for (
            let node: Element | null = element;
            node;
            node = node.parentElement
          ) {
            opacity *= Number(getComputedStyle(node).opacity);
          }
          return opacity;
        }),
      )
      .toBe(1);
  }

  test("footer link from another page lands on the section", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/over-ons");
    await page.getByRole("link", { name: "Onze diensten" }).click();
    await expectHeadingBelowNavbar(page);
  });

  test("opening /#diensten directly lands on the section", async ({ page }) => {
    await blockNoise(page);
    await page.goto("/#diensten");
    await expectHeadingBelowNavbar(page);
  });
});

test.describe("Keyboard", () => {
  test("skip link comes first and the active page is marked", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/projecten");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Naar de inhoud" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await expect(
      page.locator('nav a[aria-current="page"]', { hasText: "Projecten" }),
    ).toHaveCount(1);
  });
});

test.describe("Reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  // First counter on the home page (About figures).
  const counter = (page: Page) => page.locator("[data-counter-value]").first();

  test("normal motion: video plays, figures count, photos move", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Pauzeer de video" }),
    ).toBeVisible();

    await counter(page).scrollIntoViewIfNeeded();
    const final = await page
      .locator("[data-counter-final]")
      .first()
      .textContent();
    // Still counting shortly after coming into view.
    await expect(counter(page)).not.toHaveText(final!);
    await expect(counter(page)).toHaveText(final!, { timeout: 5_000 });

    await page.mouse.wheel(0, 400);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document.querySelector<HTMLElement>("img[data-nimg=fill]")!
              .parentElement!.style.transform,
        ),
      )
      .toContain("translateY");
  });

  test("reduced motion: still video, final figures, no movement", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await blockNoise(page);
    await page.goto("/");

    const video = page.locator("video");
    await page.getByRole("button", { name: "Start de video" }).waitFor();
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await page.getByRole("button", { name: "Start de video" }).click();
    await expect(
      page.getByRole("button", { name: "Pauzeer de video" }),
    ).toBeVisible();

    await counter(page).scrollIntoViewIfNeeded();
    const final = await page
      .locator("[data-counter-final]")
      .first()
      .textContent();
    await expect(counter(page)).toHaveText(final!, { timeout: 500 });

    // No parallax movement, no smooth (delayed) wheel scrolling.
    const before = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 400);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBe(before + 400);
    expect(
      await page.evaluate(() =>
        Array.from(
          document.querySelectorAll<HTMLElement>("img[data-nimg=fill]"),
        ).map((img) => img.parentElement!.style.transform || "none"),
      ),
    ).not.toContainEqual(expect.stringContaining("translateY(-"));

    // The project row scrolls sideways itself, up to the last project.
    const row = page.locator("section div.overflow-x-auto").first();
    await row.scrollIntoViewIfNeeded();
    const lastCard = await row.evaluate((element) => {
      element.scrollLeft = element.scrollWidth;
      const cards = element.querySelectorAll('a[href^="/projecten/"]');
      const { left, right } = cards[cards.length - 1].getBoundingClientRect();
      return { left, right };
    });
    expect(lastCard.left).toBeGreaterThanOrEqual(0);
    expect(lastCard.right).toBeLessThanOrEqual(1440 + 1);
  });
});

test.describe("Logo strip logos", () => {
  test("every logo loads at its own width and height ratio", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/", { waitUntil: "networkidle" });
    const logos = page.locator(`${LOGO_STRIP_ROW} li:not([aria-hidden]) img`);
    await expect(logos).toHaveCount(certificates.length);

    for (const [index, logo] of certificates.entries()) {
      const shown = await logos
        .nth(index)
        .evaluate((img: HTMLImageElement) => ({
          loaded: img.complete && img.naturalWidth > 0,
          ratio:
            img.getBoundingClientRect().width /
            img.getBoundingClientRect().height,
        }));
      expect(shown.loaded).toBe(true);
      expect(shown.ratio).toBeCloseTo(logo.width / logo.height, 1);
    }
  });
});
