import { expect, test, type Page } from "@playwright/test";

const requiredRoutes = [
  "/",
  "/about",
  "/services",
  "/services/website-development",
  "/services/social-media-management",
  "/services/branding-creative-design",
  "/services/content-creation",
  "/services/digital-business-setup",
  "/work",
  "/pricing",
  "/industries",
  "/process",
  "/audit",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
];

const projectRoutes = [
  "/work/aster-hotels",
  "/work/sola-market",
  "/work/northline-technology",
  "/work/maison-rue",
  "/work/atlas-travel",
  "/work/common-ground",
  "/work/orbis-studio",
  "/work/nexa-product",
];

async function assertPageWorks(page: Page, path: string) {
  const runtimeErrors: string[] = [];
  const pageError = (error: Error) => runtimeErrors.push(error.message);
  const consoleError = (message: { type: () => string; text: () => string }) =>
    message.type() === "error" && runtimeErrors.push(message.text());

  page.on("pageerror", pageError);
  page.on("console", consoleError);

  const response = await page.goto(path);
  expect(response?.status(), `Unexpected status for ${path}`).toBeLessThan(400);
  await expect(page.locator("main")).toBeVisible();
  expect((await page.locator("main").innerText()).trim().length).toBeGreaterThan(
    20,
  );
  expect(runtimeErrors, `Runtime errors on ${path}`).toEqual([]);

  page.off("pageerror", pageError);
  page.off("console", consoleError);
}

test("crawls every unique internal link from the homepage", async ({ page }) => {
  const queue = ["/"];
  const visited = new Set<string>();

  while (queue.length) {
    const path = queue.shift()!;
    if (visited.has(path)) continue;
    visited.add(path);

    await assertPageWorks(page, path);
    const links = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href") ?? ""),
    );

    for (const href of links) {
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) {
        continue;
      }
      const url = new URL(href, "http://127.0.0.1:3100");
      if (url.origin !== "http://127.0.0.1:3100") continue;
      const destination = `${url.pathname}${url.search}`;
      if (!visited.has(destination) && !destination.startsWith("/api/")) {
        queue.push(destination);
      }
    }
  }

  expect(visited.size).toBeGreaterThan(20);
});

test("opens every required route and preserved portfolio route", async ({
  page,
}) => {
  for (const path of [...requiredRoutes, ...projectRoutes]) {
    await assertPageWorks(page, path);
  }
});

test("desktop navigation and primary sales CTAs reach valid destinations", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "WE MAKE BRANDS IMPOSSIBLE TO IGNORE.",
  );
  await expect(page.locator(".selected-work")).toBeVisible();
  await expect(page.locator(".home-industries")).toBeVisible();
  await expect(page.locator(".home-pricing")).toBeVisible();
  await expect(
    page.locator('.site-nav a[href="/services"]'),
  ).toBeVisible();
  await page.locator('.site-nav a[href="/services"]').click();
  await expect(page).toHaveURL(/\/services$/);

  await page.goto("/");
  const projectLink = page.getByRole("link", { name: "START A PROJECT" });
  await expect(projectLink).toHaveAttribute("href", "/contact");
  const workLink = page.locator(
    '.hero-actions a[href="/work"]',
  );
  await expect(workLink).toHaveAttribute("href", "/work");
});

test("mobile navigation works without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".menu-button").click();
  await expect(page.locator(".mobile-panel")).toBeVisible();
  await page.locator('.mobile-panel a[href="/services"]').click();
  await expect(page).toHaveURL(/\/services$/);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("pricing and quote estimator use official starting prices", async ({
  page,
}) => {
  await page.goto("/pricing");
  const main = page.locator("main");
  await expect(main).toContainText("$299.00");
  await expect(main).toContainText("$249.00");
  await expect(main).toContainText("$149.00");
  await expect(main).toContainText("$99.00");
  await expect(main).toContainText("$79.00");
  await expect(main).toContainText("$599.00");
  await expect(main).toContainText("$899.00");
  await expect(main).toContainText("$999.00");

  const bodyText = await page.locator("body").innerText();
  for (const oldPrice of [
    "$2,400",
    "$6,800",
    "$5,400",
    "$4,200",
    "$1,800",
    "$3,200",
  ]) {
    expect(bodyText).not.toContain(oldPrice);
  }

  await page
    .locator(".quote-estimator select")
    .selectOption("website");
  await page
    .locator(".quote-estimator__options input[type='checkbox']")
    .first()
    .check();
  await expect(page.locator(".quote-estimator")).toContainText("$299.00");
});

test("portfolio, audit and contact CTAs reach their destinations", async ({
  page,
}) => {
  await page.goto("/work");
  const workCard = page.locator(".work-card").first();
  await expect(workCard).toHaveAttribute("href", /\/work\/.+/);
  await workCard.click();
  await expect(page).toHaveURL(/\/work\/.+/);

  await page.goto("/audit");
  await expect(page.locator(".audit-form")).toBeVisible();
  await page.locator('input[name="businessName"]').fill("Test Business");
  await page.locator('select[name="industry"]').selectOption("startup");
  await page.locator('textarea[name="challenges"]').fill("Need a clear digital presence");
  await page.locator('input[name="contactName"]').fill("Test Visitor");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page.locator('input[name="phone"]').fill("+1");
  await page.locator('select[name="preferredContact"]').selectOption("email");
  await page.locator(".audit-form button[type='submit']").click();
  await expect(page.locator(".audit-form .form-error")).toContainText(
    "valid international phone",
  );

  await page.goto("/contact");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "LET'S BUILD SOMETHING MEANINGFUL.",
  );
  await expect(page.locator("form")).toBeVisible();
  await page.locator('input[name="name"]').fill("Test Visitor");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page.locator('input[name="businessName"]').fill("Test Business");
  await page.locator('input[name="phone"]').fill("+973 3612 3456");
  await page.locator('select[name="service"]').selectOption("websiteDevelopment");
  await page.locator('input[name="budget"]').fill("5000");
  await page
    .locator('select[name="preferredContact"]')
    .selectOption("email");
  await page.locator('textarea[name="message"]').fill("Website project");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator(".form-error")).toContainText(
    "temporarily unavailable",
  );
  await expect(page.locator(".form-success")).toHaveCount(0);
});

test("contact form validates invalid submissions and returns honest API status", async ({
  page,
  request,
}) => {
  await page.goto("/contact");
  await page.locator('input[name="name"]').fill("Test Visitor");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page.locator('input[name="businessName"]').fill("Test Business");
  await page.locator('input[name="phone"]').fill("+1");
  await page.locator('select[name="service"]').selectOption("websiteDevelopment");
  await page.locator('input[name="budget"]').fill("299");
  await page.locator('select[name="preferredContact"]').selectOption("email");
  await page.locator('textarea[name="message"]').fill("Test project");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator(".form-error")).toContainText(
    "valid international phone",
  );

  const invalid = await request.post("/api/contact", {
    data: { name: "Test" },
  });
  expect(invalid.status()).toBe(400);

  const valid = await request.post("/api/contact", {
    data: {
      name: "Test Visitor",
      businessName: "Test Business",
      email: "test@example.com",
      phone: "+973 3612 3456",
      country: "BH",
      service: "websiteDevelopment",
      budget: "299",
      message: "Test project",
      preferredContact: "email",
      requestId: "12345678-1234-1234-1234-123456789012",
    },
  });
  expect(valid.status()).toBe(503);
  await expect(valid.json()).resolves.toEqual({
    error: "Contact delivery is not configured",
  });
});

test("footer, currency label and visible text are corrected", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer")).toContainText(
    "Concept projects are creative demonstrations and are not presented as completed client engagements.",
  );
  await expect(page.locator("footer")).not.toContainText(
    "fictional agency demonstration",
  );
  await expect(page.locator("footer")).not.toContainText("&nbsp;");

  const currencyTrigger = page.getByRole("button", { name: "Currency" });
  await expect(currencyTrigger).toBeVisible();
  expect(await currencyTrigger.innerText()).not.toContain("BHD · BHD");
  await expect(page.locator("body")).not.toContainText("&nbsp;");
});
