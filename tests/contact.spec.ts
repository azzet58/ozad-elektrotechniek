import http from "node:http";
import { expect, test, type Page } from "@playwright/test";
import { NO_KEY_PORT, RESEND_MOCK_PORT, blockNoise } from "./site";

// The test server sends contact form mail to this mock instead of Resend
// (see webServer.env in playwright.config.ts). No real email is sent.
// `body` is sent as JSON, or as-is when it is a string; "drop" closes the
// connection without an answer, as when Resend cannot be reached.
type MockReply = { status: number; body: object | string } | "drop";
let reply: MockReply;
let received: Record<string, unknown>[] = [];

const mock = http.createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    received.push(JSON.parse(body || "{}"));
    if (reply === "drop") return request.socket.destroy();
    const text =
      typeof reply.body === "string" ? reply.body : JSON.stringify(reply.body);
    response.writeHead(reply.status, { "Content-Type": "application/json" });
    response.end(text);
  });
});

test.describe.configure({ mode: "serial" });
test.beforeAll(
  () => new Promise<void>((done) => mock.listen(RESEND_MOCK_PORT, done)),
);
test.afterAll(() => new Promise<void>((done) => mock.close(() => done())));
test.beforeEach(() => {
  received = [];
  reply = { status: 200, body: { id: "test-email-id" } };
});

async function fillForm(
  page: Page,
  email = "jan@example.com",
  url = "/contact",
) {
  await blockNoise(page);
  await page.goto(url);
  await page.getByLabel("Naam").fill("Jan <b>de Vries</b>");
  await page.getByLabel("Telefoonnummer").fill("010 123 45 67");
  await page.getByLabel("E-mailadres").fill(email);
  await page
    .getByLabel("Bericht", { exact: true })
    .fill("Hallo,\n<script>alert(1)</script>");
}

const status = (page: Page) => page.getByRole("status");

test("successful submission shows confirmation and sends escaped mail", async ({
  page,
}) => {
  await fillForm(page);
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText("Uw bericht is verzonden!");
  await expect(page.getByLabel("Naam")).toHaveValue("");

  expect(received).toHaveLength(1);
  const mail = received[0];
  expect(mail.reply_to).toBe("jan@example.com");
  expect(mail.html).toContain("Jan &lt;b&gt;de Vries&lt;/b&gt;");
  expect(mail.html).toContain("Hallo,<br/>&lt;script&gt;");
  expect(mail.html).not.toContain("<script>");
  expect(mail.html).not.toContain("<b>de Vries");
});

test("a Resend error is shown as a failure and keeps the input", async ({
  page,
}) => {
  reply = {
    status: 422,
    body: { name: "validation_error", statusCode: 422, message: "Invalid" },
  };
  await fillForm(page);
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText(
    "Er is iets misgegaan. Probeer het opnieuw.",
  );
  await expect(page.getByLabel("Naam")).toHaveValue("Jan <b>de Vries</b>");
  expect(received).toHaveLength(1);
});

for (const [problem, failure] of [
  [
    "an unreadable Resend response",
    { status: 502, body: "<html>Bad gateway</html>" },
  ],
  ["an unreachable Resend API", "drop"],
] as const) {
  test(`${problem} is shown as a failure and keeps the input`, async ({
    page,
  }) => {
    reply = failure;
    await fillForm(page);
    await page.getByRole("button", { name: "Versturen" }).click();

    await expect(status(page)).toHaveText(
      "Er is iets misgegaan. Probeer het opnieuw.",
    );
    await expect(page.getByLabel("Naam")).toHaveValue("Jan <b>de Vries</b>");
  });
}

test("server rejects an invalid email address without sending", async ({
  page,
}) => {
  await fillForm(page, "geen-adres");
  // Skip the browser's own check to test the server-side validation.
  await page.locator("form").evaluate((form: HTMLFormElement) => {
    form.noValidate = true;
  });
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText("Vul een geldig e-mailadres in.");
  expect(received).toHaveLength(0);
});

test("a filled-in honeypot is rejected without sending", async ({ page }) => {
  await fillForm(page);
  await page
    .locator('input[name="honeypot"]')
    .evaluate((input: HTMLInputElement) => (input.value = "spam"));
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText("Er is iets misgegaan.");
  expect(received).toHaveLength(0);
});

test("without an API key nothing is sent and the input stays", async ({
  page,
}) => {
  await fillForm(
    page,
    "jan@example.com",
    `http://localhost:${NO_KEY_PORT}/contact`,
  );
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText(
    "Er is iets misgegaan. Probeer het opnieuw.",
  );
  await expect(page.getByLabel("Naam")).toHaveValue("Jan <b>de Vries</b>");
  expect(received).toHaveLength(0);
});

test("a refused request (rate limit) shows an error, not success", async ({
  page,
}) => {
  await fillForm(page);
  // What Vercel's firewall answers once the rate limit is reached.
  await page.route("**/contact", (route) =>
    route.request().method() === "POST"
      ? route.fulfill({ status: 429, body: "Too Many Requests" })
      : route.continue(),
  );
  await page.getByRole("button", { name: "Versturen" }).click();

  await expect(status(page)).toHaveText(
    "Er is iets misgegaan. Probeer het later opnieuw.",
  );
  await expect(page.getByLabel("Naam")).toHaveValue("Jan <b>de Vries</b>");
  await expect(page.getByLabel("E-mailadres")).toHaveValue("jan@example.com");
  expect(received).toHaveLength(0);
});
