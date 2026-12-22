import { expect, test, type Locator, type Page } from "@playwright/test";
import { stats } from "../content/home";
import { certificates } from "../content/site";
import { FIGURES_ROW, LOGOS_ROW, STATS_BAND, blockNoise } from "./site";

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

test.describe("Focus outline", () => {
  // Reduced motion: no fade-in movement or smooth scrolling while the
  // screenshot is taken; the outline itself is the same in both modes.
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  /**
   * Share of each side of the element (its middle 30%) where a pixel 1-5px
   * outside the box has the outline colour, read from a real screenshot:
   * checks what is painted, not only the computed style. Also the
   * outline's contrast with the background beside it.
   */
  async function paintedOutline(page: Page, selector: string) {
    const element = page.locator(selector).first();
    await element.scrollIntoViewIfNeeded();
    await element.focus();
    await expect(element).toBeInViewport({ ratio: 1 });
    // Colour transitions (e.g. footer links) have ended.
    await page.waitForTimeout(500);
    const box = await element.evaluate((el) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return {
        left,
        top,
        width,
        height,
        color: getComputedStyle(el).outlineColor,
      };
    });
    const screenshot = (await page.screenshot()).toString("base64");

    return page.evaluate(
      async ({ screenshot, box }) => {
        const image = new Image();
        image.src = `data:image/png;base64,${screenshot}`;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d")!;
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, image.width, image.height);
        // The outline colour as the screenshot shows it.
        context.fillStyle = box.color;
        context.fillRect(0, 0, 1, 1);
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
        const matches = (x: number, y: number) => {
          const i = (Math.round(y) * image.width + Math.round(x)) * 4;
          const d = pixels.data;
          return (
            Math.abs(d[i] - r) +
              Math.abs(d[i + 1] - g) +
              Math.abs(d[i + 2] - b) <
            90
          );
        };
        const share = (points: (offset: number) => [number, number][]) => {
          const lines = [1, 2, 3, 4, 5].map(points);
          const painted = lines[0].filter((_, i) =>
            lines.some((line) => matches(...line[i])),
          );
          return painted.length / lines[0].length;
        };
        const along = (start: number, length: number) =>
          Array.from(
            { length: 31 },
            (_, i) => start + length * (0.35 + i / 100),
          );
        const { left, top, width, height } = box;
        const right = left + width - 1;
        const bottom = top + height - 1;
        // Contrast between the outline and the background 8px beside it.
        const i =
          (Math.round(top + height / 2) * image.width + Math.round(left - 8)) *
          4;
        const luminance = (rgb: number[]) => {
          const [lr, lg, lb] = rgb.map((v) => {
            const c = v / 255;
            return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
        };
        const l1 = luminance([r, g, b]);
        const l2 = luminance(Array.from(pixels.data.slice(i, i + 3)));
        const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        return {
          contrast,
          top: share((o) => along(left, width).map((x) => [x, top - o])),
          bottom: share((o) => along(left, width).map((x) => [x, bottom + o])),
          left: share((o) => along(top, height).map((y) => [left - o, y])),
          right: share((o) => along(top, height).map((y) => [right + o, y])),
        };
      },
      { screenshot, box },
    );
  }

  for (const { name, path, selector } of [
    // Links around a block: Chromium paints no outline around an inline one.
    { name: "project card", path: "/projecten", selector: "main article a" },
    { name: "footer icon", path: "/", selector: "footer a[aria-label]" },
    { name: "footer logo", path: "/", selector: 'footer a[href="/"]' },
    // White outline on the dark vacancy panel.
    {
      name: "vacancy button",
      path: "/vacatures",
      selector: "main .bg-zinc-800 a",
    },
  ]) {
    test(`is painted on every side: ${name}`, async ({ page }) => {
      await blockNoise(page);
      await page.goto(path, { waitUntil: "networkidle" });
      // Keyboard use, so focus() shows the outline (:focus-visible).
      await page.keyboard.press("Tab");
      const { contrast, ...sides } = await paintedOutline(page, selector);
      for (const share of Object.values(sides)) {
        expect(share, JSON.stringify(sides)).toBeGreaterThanOrEqual(0.9);
      }
      // WCAG non-text contrast against the colour around it.
      expect(contrast).toBeGreaterThanOrEqual(3);
    });
  }
});

test.describe("Reduced motion", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  // First counter on the home page (key figures).
  const counter = (page: Page) => page.locator("[data-counter-value]").first();

  test("normal motion: video plays, figures count, photos move", async ({
    page,
  }) => {
    // The video file loads here (blockNoise leaves it out): the button
    // follows whether the video really plays.
    await page.route("**/_vercel/**", (route) => route.abort());
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Pauzeer de video" }),
    ).toBeVisible();
    await expect
      .poll(() =>
        page.locator("video").evaluate((v: HTMLVideoElement) => v.paused),
      )
      .toBe(false);

    await page.locator(STATS_BAND).scrollIntoViewIfNeeded();
    const final = await page
      .locator("[data-counter-final]")
      .first()
      .textContent();
    // Still counting shortly after coming into view.
    await expect(counter(page)).not.toHaveText(final!);
    // Copies of a figure in the moving row show the same number.
    const equal = await page
      .locator(`${FIGURES_ROW} li`)
      .evaluateAll((items, count) => {
        const shown = items.map(
          (li) => li.querySelector("[data-counter-value]")!.textContent,
        );
        return shown.every((text, i) => text === shown[i % count]);
      }, stats.length);
    expect(equal).toBe(true);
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
    // The video file loads, so Start can really play it.
    await page.route("**/_vercel/**", (route) => route.abort());
    await page.goto("/");

    const video = page.locator("video");
    await page.getByRole("button", { name: "Start de video" }).waitFor();
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await page.getByRole("button", { name: "Start de video" }).click();
    await expect(
      page.getByRole("button", { name: "Pauzeer de video" }),
    ).toBeVisible();

    await page.locator(STATS_BAND).scrollIntoViewIfNeeded();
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

test.describe("Hero video button", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("offers Start when the browser refuses to play", async ({ page }) => {
    // E.g. power saving: play() is refused and the video stays still.
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = () =>
        Promise.reject(new DOMException("Refused", "NotAllowedError"));
    });
    await page.route("**/_vercel/**", (route) => route.abort());
    await page.goto("/");
    const start = page.getByRole("button", { name: "Start de video" });
    await expect(start).toBeVisible();
    expect(
      await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused),
    ).toBe(true);
    // Still refused: the button keeps offering Start.
    await start.click();
    await expect(start).toBeVisible();
  });
});

test.describe("Logo strip logos", () => {
  test("every logo loads at its own width and height ratio", async ({
    page,
  }) => {
    await blockNoise(page);
    await page.goto("/", { waitUntil: "networkidle" });
    const logos = page.locator(`${LOGOS_ROW} li:not([aria-hidden]) img`);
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

test.describe("Key figures", () => {
  test("both rows loop without a gap or jump", async ({ page }) => {
    // A full loop takes up to three minutes, so the test runs the animation
    // frames itself, 40ms apart (the longest step Motion takes).
    await page.addInitScript(() => {
      let now = performance.now();
      let id = 0;
      let queue = new Map<number, FrameRequestCallback>();
      performance.now = () => now;
      window.requestAnimationFrame = (callback) => {
        queue.set(++id, callback);
        return id;
      };
      window.cancelAnimationFrame = (handle) => void queue.delete(handle);
      const nextFrame = () => {
        now += 40;
        const callbacks = queue;
        queue = new Map();
        callbacks.forEach((callback) => callback(now));
      };
      Object.assign(window, { nextFrame });
      setInterval(nextFrame, 40);
    });
    await blockNoise(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator(STATS_BAND).evaluate((band) => band.scrollIntoView());
    await page.waitForTimeout(1000);

    const results = await page.evaluate(
      async (rows) => {
        const { nextFrame } = window as unknown as { nextFrame: () => void };
        const x = (el: Element) => el.getBoundingClientRect().left;
        const tracked = rows.map(({ selector, count }) => {
          const row = document.querySelector(selector)!;
          const set = x(row.children[count]) - x(row.children[0]);
          return {
            row,
            set,
            last: x(row),
            loops: 0,
            gaps: 0,
            jumps: 0,
          };
        });
        for (let frame = 0; frame < 5000; frame++) {
          nextFrame();
          await Promise.resolve(); // Motion reads the time anew
          for (const t of tracked) {
            const { left, right } = t.row.getBoundingClientRect();
            if (left > 0 || right < window.innerWidth) t.gaps++;
            // Starting again moves the row by one set, which looks the same.
            let step = Math.abs(left - t.last);
            if (step > t.set / 2) {
              t.loops++;
              step = Math.abs(step - t.set);
            }
            if (step > 1) t.jumps++;
            t.last = left;
          }
        }
        return tracked.map(({ loops, gaps, jumps }) => ({
          looped: loops > 0,
          gaps,
          jumps,
        }));
      },
      [
        { selector: FIGURES_ROW, count: stats.length },
        { selector: LOGOS_ROW, count: certificates.length },
      ],
    );
    const seamless = { looped: true, gaps: 0, jumps: 0 };
    expect(results).toEqual([seamless, seamless]);
  });

  // Number of figures on each row, top to bottom.
  const rows = (list: Locator) =>
    list.locator("li").evaluateAll((items) => {
      const counts = new Map<number, number>();
      for (const item of items) {
        const top = Math.round(item.getBoundingClientRect().top);
        counts.set(top, (counts.get(top) ?? 0) + 1);
      }
      return [...counts.values()];
    });

  test("standing still, other numbers of figures fit at every width", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await blockNoise(page);
    await page.goto("/", { waitUntil: "networkidle" });
    const list = page.locator(FIGURES_ROW);
    // A copy outside React with one set, to add and remove figures in.
    await list.evaluate((ul) => {
      const copy = ul.cloneNode(true) as HTMLElement;
      for (const li of [...copy.children])
        if (li.hasAttribute("aria-hidden")) li.remove();
      ul.replaceWith(copy);
    });

    for (const width of [320, 375, 600, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      for (const count of [stats.length, 1, 3, 4, 6, 8]) {
        // Repeats or removes figures in the page, as editing content/ would.
        const fits = await list.evaluate((ul, count) => {
          const item = ul.children[0];
          while (ul.children.length > count) ul.lastElementChild!.remove();
          while (ul.children.length < count) ul.append(item.cloneNode(true));
          return [...ul.children].every((li) => {
            const { left, right } = li.getBoundingClientRect();
            return (
              left >= 0 &&
              right <= window.innerWidth &&
              li.scrollWidth <= li.clientWidth
            );
          });
        }, count);
        expect(fits, `${count} figures at ${width}px`).toBe(true);
        // Two columns on phones, one row from tablets when they fit.
        const perRow = await rows(list);
        if (width < 768) {
          expect(perRow).toHaveLength(Math.ceil(count / 2));
        } else if (count <= 5) {
          expect(perRow, `${count} figures at ${width}px`).toEqual([count]);
        }
      }
    }
  });
});
