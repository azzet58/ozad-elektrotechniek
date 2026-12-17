import { defineConfig, devices } from "@playwright/test";

/**
 * Visual regression + layout checks.
 *
 * The reference is always the live production site, captured on demand:
 *   1. npm run build
 *   2. npm run test:visual:baseline   -> screenshots of the live site
 *   3. npm run test:visual            -> compares the local build against them
 *
 * Screenshots are stored in tests/__screenshots__ (gitignored), so no binary
 * baselines are committed and the comparison always runs on one machine.
 */

export const LIVE_URL = "https://www.ozadelektrotechniek.nl";
const LOCAL_PORT = 3100;
const LOCAL_URL = `http://localhost:${LOCAL_PORT}`;

export default defineConfig({
  testDir: "./tests",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  // Never create baselines implicitly; only test:visual:baseline writes them.
  updateSnapshots: "none",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  timeout: 90_000,
  reporter: [["list"], ["html", { open: "never" }]],
  expect: {
    // Full-page captures at 2560px take a few seconds each.
    timeout: 30_000,
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      // Makes screenshots repeatable; see the file for why.
      stylePath: "./tests/screenshot.css",
      // Calibrated live-vs-local on the unchanged codebase (Dec 2026): with
      // fonts and images pinned (tests/site.ts) all 99 screenshots were
      // pixel-identical even at threshold 0. These values are a small safety
      // margin. Keep threshold low: the default (0.2) misses a change from
      // blue-600 to blue-700 (colour distance ~0.07).
      threshold: 0.02,
      maxDiffPixels: 20,
    },
  },
  use: {
    ...devices["Desktop Chrome"],
    trace: "off",
    screenshot: "off",
  },
  projects: [
    {
      name: "baseline",
      testMatch: /visual\.spec\.ts/,
      use: { baseURL: LIVE_URL },
    },
    {
      name: "local",
      use: { baseURL: LOCAL_URL },
    },
  ],
  webServer: {
    command: `npm run start -- -p ${LOCAL_PORT}`,
    url: LOCAL_URL,
    // Always start a fresh server: a reused one can serve a stale build.
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
