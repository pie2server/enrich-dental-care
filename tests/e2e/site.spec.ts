import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const GUIDES = ["general-dentistry", "cosmetic-dentistry", "dental-implants", "orthodontics", "root-canal-treatment", "teeth-whitening", "preventive-care", "restorative-dentistry"].map((slug) => `/treatments/${slug}`);
const PAGES = ["/", "/about", "/treatments", ...GUIDES, "/reviews", "/gallery", "/contact", "/book-appointment", "/privacy-policy", "/style-guide"];
const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];

for (const path of PAGES) {
  test(`${path} fits every width without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow at ${width}px`).toBe(0);
    }
    expect(errors).toEqual([]);
  });

  for (const width of [390, 1440]) {
    test(`${path} has no accessibility violations at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      // Bring every revealed section into view before measuring contrast.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        await new Promise((r) => setTimeout(r, 1200));
      });
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
    });
  }
}

test("every internal link and image works", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const urls = await page.evaluate(() => [...[...document.querySelectorAll("a[href]")].map((a) => (a as HTMLAnchorElement).href), ...[...document.images].map((i) => i.src)]);
    for (const url of urls) if (url.startsWith("http://localhost")) seen.add(url.split("#")[0]);
  }
  for (const url of seen) expect((await request.get(url)).status(), url).toBe(200);
  expect(seen.size).toBeGreaterThan(20);
});

test("each page has its own metadata, one h1 and no unverified claims", async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string | null>();
  for (const path of PAGES) {
    await page.goto(path);
    titles.add(await page.title());
    expect(await page.locator("h1").count(), path).toBe(1);
    expect(await page.locator('link[rel="canonical"]').count(), path).toBe(1);
    descriptions.add(await page.locator('meta[name="description"]').getAttribute("content"));
    const jsonLd = (await page.locator('script[type="application/ld+json"]').allTextContents()).join();
    expect(jsonLd).toContain('"Dentist"');
    expect(jsonLd).not.toMatch(/aggregateRating|review|openingHours/i);
  }
  expect(titles.size).toBe(PAGES.length);
  expect(descriptions.size).toBe(PAGES.length);
});

test("unknown pages return 404", async ({ page }) => {
  expect((await page.goto("/treatments/nope"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We cannot find that page");
});

test("security headers are set", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("content is readable without JavaScript", async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto("http://localhost:3210/");
  await expect(page.locator("[data-reveal]").first()).toHaveCSS("opacity", "1");
  await expect(page.getByAltText("3D illustration of a ceramic molar")).toBeVisible();
});

test("mobile menu works with the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole("dialog").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/contact/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("gallery opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Enlarge: Inside a molar" }).press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Image 3 of 7");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("The upper front teeth");
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("Image 7 of 7");
  await dialog.getByRole("button", { name: "Next image" }).click();
  await expect(dialog).toContainText("Image 1 of 7");
  await page.mouse.move(900, 300);
  await page.mouse.down();
  await page.mouse.move(600, 300, { steps: 5 });
  await page.mouse.up();
  await expect(dialog).toContainText("Image 2 of 7");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("Image 1 of 7");
  expect((await new AxeBuilder({ page }).include('[role="dialog"]').analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Enlarge: A molar, crown to root" })).toBeFocused();
});

test("a short flick turns the gallery page, and flicking back cancels", async ({ page }) => {
  await page.goto("/gallery");
  await page.getByRole("button", { name: "Enlarge: Inside a molar" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Image 3 of 7");
  await page.mouse.move(700, 300);
  await page.mouse.down();
  await page.mouse.move(665, 300, { steps: 3 });
  await page.mouse.up();
  await expect(dialog).toContainText("Image 4 of 7");
  await page.mouse.move(700, 300);
  await page.mouse.down();
  await page.mouse.move(500, 300, { steps: 4 });
  await page.mouse.move(560, 300, { steps: 4 });
  await page.mouse.up();
  await expect(dialog).toContainText("Image 4 of 7");
});

test("booking form explains mistakes, then sends a real email", async ({ page, request }) => {
  await page.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => console.error("CSP", e.violatedDirective)));
  const violations: string[] = [];
  page.on("console", (m) => m.text().startsWith("CSP") && violations.push(m.text()));
  await page.goto("/book-appointment");
  await page.getByRole("button", { name: "Send request" }).click();
  const summary = page.getByRole("alert").filter({ hasText: "Please check these details" });
  await expect(summary).toBeFocused();
  await summary.getByRole("link", { name: "Enter your full name" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();

  const name = `Test Patient ${Date.now()}`;
  await page.getByLabel("Full name").fill(name);
  await page.getByLabel("Phone number").fill("98765 43210");
  await page.getByLabel("Treatment of interest").selectOption("dental-implants");
  await page.getByLabel("Preferred date").fill((await page.getByLabel("Preferred date").getAttribute("max"))!);
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByRole("heading", { name: "Request sent" })).toBeVisible();
  await expect(page.getByText("Thank you for contacting Enrich Dental Care. Our team will get in touch with you to confirm your appointment.")).toBeVisible();
  await expect(page.getByText("not booked until then")).toBeVisible();
  expect(await (await request.get("http://localhost:2526")).text()).toContain(name);
  expect(violations).toEqual([]);
});

test("booking form keeps what was typed when sending fails", async ({ page }) => {
  await page.route("**/api/appointments", (r) => r.fulfill({ status: 502, json: { error: "Your request was not sent." } }));
  await page.goto("/book-appointment");
  await page.getByLabel("Full name").fill("Test Patient");
  await page.getByLabel("Phone number").fill("9876543210");
  await page.getByLabel("Preferred date").fill((await page.getByLabel("Preferred date").getAttribute("min"))!);
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Your request was not sent.")).toBeVisible();
  await expect(page.getByLabel("Phone number")).toHaveValue("9876543210");
});

test("homepage shows its sections in order and nothing unverified", async ({ page }) => {
  await page.goto("/");
  expect((await page.locator("main > section h2").allTextContents()).map((t) => t.trim())).toEqual([
    "Dental care, close to home in Nizampet",
    "Understand a treatment before you choose it",
    "Why choose Enrich Dental Care",
    "Modern dentistry, made visible",
    "A look at a modern dental room",
    "Before you visit",
    "Tell us when you would like to come in",
    "Opposite Mithra Hills Arch, Nizampet",
  ]);
  await expect(page.getByText("They do not show Enrich Dental Care")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Reviews" })).toHaveCount(0);
});

test("homepage buttons and links go to the right place", async ({ page }) => {
  for (const [name, url] of [["Book an appointment", /book-appointment$/], ["Explore treatments", /treatments$/], ["About the clinic", /about$/], ["View the gallery", /gallery$/]] as const) {
    await page.goto("/");
    await page.locator("main").getByRole("link", { name }).first().click();
    await expect(page).toHaveURL(url);
  }
  await page.goto("/");
  for (const link of await page.locator('a[href^="tel:"]').all()) await expect(link).toHaveAttribute("href", "tel:+916300617213");
  for (const link of await page.getByRole("link", { name: /Get directions/ }).all()) await expect(link).toHaveAttribute("href", /google\.com\/maps/);
});

test("the Google map loads only when asked", async ({ page }) => {
  const google: string[] = [];
  await page.route(/google\.com/, (r) => {
    google.push(r.request().url());
    return r.fulfill({ contentType: "text/html", body: "<p>map</p>" });
  });
  await page.goto("/");
  const show = page.getByRole("button", { name: "Show the map" });
  await show.scrollIntoViewIfNeeded();
  expect(google).toEqual([]);
  await show.click();
  await expect(page.frameLocator("iframe").getByText("map")).toBeVisible();
  expect(google).toHaveLength(1);
});

for (const width of [375, 768, 1024, 1440]) {
  test(`homepage fits at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 600) {
      await page.evaluate((top) => scrollTo(0, top), y);
      await page.waitForTimeout(150);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    for (const img of await page.locator("main img").all()) {
      if (await img.isVisible()) await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    expect(errors).toEqual([]);
  });
}

test("a treatment page leads to related guides and a form with that treatment chosen", async ({ page }) => {
  for (const path of GUIDES) {
    await page.goto(path);
    const related = page.locator("section", { has: page.getByRole("heading", { name: "Related guides" }) }).getByRole("link");
    await expect(related).toHaveCount(3);
    for (const link of await related.all()) expect(await link.getAttribute("href")).not.toBe(path);
  }
  await page.goto("/treatments/root-canal-treatment");
  await page.locator("main").getByRole("link", { name: "Book an appointment" }).first().click();
  await expect(page.getByLabel("Treatment of interest")).toHaveValue("root-canal-treatment");
  await page.goto("/book-appointment?treatment=nonsense");
  await expect(page.getByLabel("Treatment of interest")).toHaveValue("not-sure");
});

test("booking form shows progress, ignores repeat taps and does not email a duplicate", async ({ page, request }) => {
  let calls = 0;
  await page.route("**/api/appointments", async (r) => {
    calls++;
    await new Promise((done) => setTimeout(done, 800));
    await r.continue();
  });
  const name = `Duplicate Test ${Date.now()}`;
  for (let visit = 1; visit <= 2; visit++) {
    await page.goto("/book-appointment");
    await page.getByLabel("Full name").fill(name);
    await page.getByLabel("Phone number").fill("9876543210");
    await page.getByLabel("Preferred date").fill((await page.getByLabel("Preferred date").getAttribute("max"))!);
    await page.getByRole("button", { name: "Send request" }).click();
    const busy = page.getByRole("button", { name: "Sending request" });
    await expect(busy).toHaveAttribute("aria-disabled", "true");
    await busy.click({ force: true });
    await page.getByLabel("Full name").press("Enter");
    await expect(page.getByRole("heading", { name: "Request sent" })).toBeVisible();
    expect(calls).toBe(visit);
  }
  expect((await (await request.get("http://localhost:2526")).text()).split(name).length - 1).toBe(1);
});

test("booking form recovers when the connection drops", async ({ page }) => {
  await page.route("**/api/appointments", (r) => r.abort());
  await page.goto("/book-appointment");
  await page.getByLabel("Full name").fill("Test Patient");
  await page.getByLabel("Phone number").fill("9876543210");
  await page.getByLabel("Preferred date").fill((await page.getByLabel("Preferred date").getAttribute("min"))!);
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "We could not tell whether your request was sent" })).toBeFocused();
  await expect(page.getByRole("button", { name: "Send request" })).toBeEnabled();
});
