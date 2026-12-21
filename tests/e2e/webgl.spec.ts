import { expect, test } from "@playwright/test";

test("hero goes live, and stays still with reduced motion", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-scene]").first()).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(4000);
  await expect(page.locator("[data-scene]").first()).toHaveAttribute("data-scene", "still");
  expect(await page.locator("canvas").count()).toBe(0);
});

test("every model loads and responds to its controls", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/");
  await page.getByRole("tablist").scrollIntoViewIfNeeded();
  for (const tab of ["Inside a tooth", "Dental implant", "Dental crown", "Tooth alignment"]) {
    await page.getByRole("tab", { name: tab }).click();
    const viewer = page.getByRole("tabpanel").locator("[data-scene]");
    await expect(viewer).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
    await page.waitForTimeout(900);
    const before = await viewer.screenshot();
    await page.getByRole("slider").press(tab === "Tooth alignment" ? "Home" : "End");
    await page.waitForTimeout(1200);
    expect((await viewer.screenshot()).equals(before), tab).toBe(false);
  }
  expect(errors).toEqual([]);
});

test("a missing model leaves the still image in place", async ({ page }) => {
  await page.route("**/models/*.glb", (r) => r.abort());
  await page.goto("/");
  await page.waitForTimeout(4000);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("[data-scene]").first()).toHaveAttribute("data-scene", "still");
});

test("only one canvas exists at a time, and the hero comes back", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("[data-scene]").first();
  const viewer = page.getByRole("tabpanel").locator("[data-scene]");
  await expect(hero).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  expect(await page.locator("canvas").count()).toBe(1);
  await viewer.scrollIntoViewIfNeeded();
  await expect(viewer).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  await expect(hero).toHaveAttribute("data-scene", "still");
  expect(await page.locator("canvas").count()).toBe(1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(hero).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  expect(await page.locator("canvas").count()).toBe(1);
});

test("a slow model shows the loader over the still image", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((r) => (release = r));
  await page.route("**/models/tooth.glb", async (r) => {
    await held;
    await r.continue();
  });
  await page.goto("/");
  await expect(page.locator("[data-scene-loader]").first()).toBeVisible({ timeout: 20_000 });
  await expect(page.getByAltText("3D illustration of a ceramic molar")).toBeVisible();
  release();
  await expect(page.locator("[data-scene]").first()).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  await expect(page.locator("[data-scene-loader]")).toHaveCount(0);
});

test("losing the graphics context brings the still image back", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("[data-scene]").first();
  await expect(hero).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  await page.evaluate(() => document.querySelector("canvas")!.getContext("webgl2")!.getExtension("WEBGL_lose_context")!.loseContext());
  await expect(hero).toHaveAttribute("data-scene", "still");
  expect(await page.locator("canvas").count()).toBe(0);
});

test("a device that cannot keep up goes back to the still image", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("[data-scene]").first();
  await expect(hero).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  // Block every frame for 70ms, about 14 frames a second.
  await page.evaluate(() => {
    const slow = () => {
      const end = performance.now() + 70;
      while (performance.now() < end);
      requestAnimationFrame(slow);
    };
    requestAnimationFrame(slow);
  });
  await expect(hero).toHaveAttribute("data-scene", "still", { timeout: 30_000 });
  expect(await page.locator("canvas").count()).toBe(0);
});

test("the hero comes to rest, then wakes when the pointer moves", async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { draws: number };
    w.draws = 0;
    const original = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...args) {
      w.draws++;
      return original.apply(this, args);
    };
  });
  const draws = () =>
    page.evaluate(async () => {
      const w = window as unknown as { draws: number };
      const before = w.draws;
      await new Promise((r) => setTimeout(r, 1000));
      return w.draws - before;
    });
  await page.goto("/");
  const hero = page.locator("[data-scene]").first();
  await expect(hero).toHaveAttribute("data-scene", "live", { timeout: 20_000 });
  expect(await draws()).toBeGreaterThan(0);
  await expect.poll(draws, { timeout: 25_000 }).toBe(0);
  await page.mouse.move(400, 300);
  await page.mouse.move(700, 300);
  expect(await draws()).toBeGreaterThan(0);
  await expect(hero).toHaveAttribute("data-scene", "live");
});
