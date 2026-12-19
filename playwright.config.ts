import { defineConfig, devices } from "@playwright/test";
import { NO_KEY_PORT, RESEND_MOCK_PORT } from "./tests/site";

/**
 * Visual regression, content and layout checks. See README.md, "Testing".
 *
 * Approved baselines live in tests/__snapshots__ and are committed:
 *   npm run test:visual          compare a local build against them (CI gate)
 *   npm run test:visual:update   approve intended changes (scope with --grep)
 *   npm run test:visual:live     smoke-test production (no screenshots)
 */

const LIVE_URL = "https://www.ozadelektrotechniek.nl";
const LOCAL_PORT = 3100;
const LOCAL_URL = `http://localhost:${LOCAL_PORT}`;

// The live check needs no local server.
const liveOnly = process.argv.includes("--project=live");

export default defineConfig({
  testDir: "./tests",
  snapshotPathTemplate: "{testDir}/__snapshots__/{arg}{ext}",
  // Never create or change baselines implicitly; only test:visual:update does.
  updateSnapshots: "none",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : 3,
  timeout: 120_000,
  reporter: [["list"], ["html", { open: "never" }]],
  expect: {
    // Full-page captures at 2560px take a few seconds each.
    timeout: 30_000,
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      // Makes text rendering repeatable; see the file.
      stylePath: "./tests/screenshot.css",
      // Per-pixel colour tolerance. The default (0.2) misses a change such
      // as blue-600 -> blue-700; 0.05 still absorbs anti-aliasing noise.
      threshold: 0.05,
      // Up to 0.1% of pixels may differ (about 6,000 on a full desktop
      // page): enough for rendering noise, far less than any real change.
      maxDiffPixelRatio: 0.001,
    },
  },
  use: {
    ...devices["Desktop Chrome"],
    trace: "off",
    screenshot: "off",
  },
  projects: [
    {
      name: "local",
      use: { baseURL: LOCAL_URL },
    },
    {
      name: "live",
      // Production smoke test: URLs, overflow, errors. Screenshots are not
      // compared against live: Vercel encodes photos slightly differently.
      testMatch: /layout\.spec\.ts/,
      use: {
        baseURL: LIVE_URL,
        // Only where outbound traffic must use a proxy (e.g. sandboxed dev
        // environments); unset on GitHub Actions.
        proxy: process.env.HTTPS_PROXY
          ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" }
          : undefined,
      },
    },
  ],
  webServer: liveOnly
    ? undefined
    : [
        {
          command: `npm run start -- -p ${LOCAL_PORT}`,
          url: LOCAL_URL,
          // The contact form sends to a local mock of the Resend API
          // (tests/contact.spec.ts), never to the real service.
          env: {
            RESEND_API_KEY: "re_test_key",
            RESEND_BASE_URL: `http://localhost:${RESEND_MOCK_PORT}`,
          },
          // Always start a fresh server: a reused one can serve a stale build.
          reuseExistingServer: false,
          timeout: 60_000,
        },
        {
          // The same build without a Resend API key, for the contact form's
          // "not configured" case (tests/contact.spec.ts).
          command: `npm run start -- -p ${NO_KEY_PORT}`,
          url: `http://localhost:${NO_KEY_PORT}`,
          env: {
            RESEND_API_KEY: "",
            RESEND_BASE_URL: `http://localhost:${RESEND_MOCK_PORT}`,
          },
          reuseExistingServer: false,
          timeout: 60_000,
        },
      ],
});
