import { test, expect } from "@playwright/test";
import targets from "./work-targets.json" with { type: "json" };

test("renders the work heading", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "World-class digital products",
  );
});

test("hero matches the measured landing box", async ({ page }) => {
  const t = targets["1521"];
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/work");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);
  const h1 = (await page.locator("#work-hero h1").boundingBox())!;
  expect(Math.abs(h1.x - t.hero.h1.x)).toBeLessThan(2.5);
  expect(Math.abs(h1.y - t.hero.h1.y)).toBeLessThan(2.5);
  expect(Math.abs(h1.width - t.hero.h1.width)).toBeLessThan(2.5);
});

test("header keeps six links and marks work", async ({ page }) => {
  await page.goto("/work");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.getByRole("link")).toHaveCount(6);
  await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("reduced motion keeps the hero readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  const inner = page.locator(".word-inner").first();
  await expect(inner).toHaveCSS("opacity", "1");
  expect(
    await inner.evaluate((e) => getComputedStyle(e).transform),
  ).toMatch(/none|matrix\(1, 0, 0, 1, 0, 0\)/);
});

test("featured grid matches measured geometry", async ({ page }) => {
  const t = targets["1521"];
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/work");
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".work-card").nth(15).scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const grid = (await page.locator(".work-grid").boundingBox())!;
  expect(Math.abs(grid.width - t.grid.width)).toBeLessThan(2.5);
  const boxes = await page.locator(".work-card").evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { w: r.width, h: r.height };
    }),
  );
  expect(boxes).toHaveLength(16);
  expect(Math.abs(boxes[0].w - grid.width)).toBeLessThan(2.5);
  expect(Math.abs(boxes[1].w - (grid.width - t.grid.gap) / 2)).toBeLessThan(2.5);
  expect(Math.abs(boxes[0].h / boxes[0].w - 890 / 1452)).toBeLessThan(0.002);
  expect(Math.abs(boxes[1].h / boxes[1].w - 890 / 710)).toBeLessThan(0.002);
});

test("categories list all ten entries", async ({ page }) => {
  await page.goto("/work");
  const links = page.locator(".categories a");
  await expect(links).toHaveCount(10);
  await expect(links.first()).toContainText("Featured");
  await expect(links.first()).toHaveAttribute("aria-current", "page");
});

test("all posters decode and no width overflows", async ({ page }) => {
  for (const width of [1521, 1440, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/work");
    await page.locator(".work-card").nth(15).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    expect(
      await page.locator(".work-card img").evaluateAll((imgs) =>
        imgs.every(
          (i) =>
            (i as HTMLImageElement).complete &&
            (i as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    ).toBe(true);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width + 1);
  }
});

test("cards reveal once and stay visible", async ({ page }) => {
  await page.goto("/work");
  const card = page.locator(".work-card").nth(10);
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute("data-revealed", "true");
  await expect(card).toHaveCSS("opacity", "1");
  const matrix = await card.evaluate((e) => getComputedStyle(e).transform);
  if (matrix !== "none") {
    const [a, b, c, d, tx, ty] = matrix
      .slice(matrix.indexOf("(") + 1, -1)
      .split(",")
      .map(Number);
    expect(Math.abs(a - 1)).toBeLessThan(0.001);
    expect(Math.abs(d - 1)).toBeLessThan(0.001);
    expect(Math.abs(b) + Math.abs(c)).toBeLessThan(0.001);
    expect(Math.abs(tx)).toBeLessThan(0.5);
    expect(Math.abs(ty)).toBeLessThan(0.5);
  }
});

test("hover moves the poster", async ({ page }) => {
  await page.setViewportSize({ width: 1521, height: 900 });
  await page.goto("/work");
  const card = page.locator(".work-card--landscape").first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const img = card.locator("img");
  const before = await img.evaluate((e) => getComputedStyle(e).transform);
  await card.hover();
  await page.waitForTimeout(600);
  expect(await img.evaluate((e) => getComputedStyle(e).transform)).not.toBe(
    before,
  );
});

test("reduced motion shows cards without movement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  const card = page.locator(".work-card").nth(10);
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveCSS("opacity", "1");
  expect(await card.evaluate((e) => getComputedStyle(e).transform)).toMatch(
    /none|matrix\(1, 0, 0, 1, 0, 0\)/,
  );
});

test("category query filters the featured set", async ({ page }) => {
  await page.goto("/work?category=not-for-profit");
  await expect(page.locator(".work-card")).toHaveCount(3);
  await expect(
    page.locator(".categories a[aria-current='page']"),
  ).toContainText("Not for Profit");
  await expect(page.locator(".work-card__title")).toContainText([
    "National Breast Cancer Foundation",
    "Cancer Council WA",
    "PeopleKind",
  ]);
});

test("unknown category falls back to featured", async ({ page }) => {
  await page.goto("/work?category=tidak-ada");
  await expect(page.locator(".work-card")).toHaveCount(16);
  await expect(
    page.locator(".categories a[aria-current='page']"),
  ).toContainText("Featured");
});

test("footer keeps the contact call to action", async ({ page }) => {
  await page.goto("/work");
  const footer = page.locator("footer#contact");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).toContainText("Let's make");
  await expect(footer).toContainText("We work globally");
  await expect(footer.locator(".footBar")).toContainText("Local motion study");
});

test("page spacing matches the reference landmarks", async ({ page }) => {
  const t = targets["1521"];
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/work");
  await page.locator("footer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const gap = await page.evaluate(() => {
    const grid = document.querySelector(".work-grid")!.getBoundingClientRect();
    const footer = document.querySelector("footer")!.getBoundingClientRect();
    return footer.top - grid.bottom;
  });
  expect(Math.abs(gap - t.spacing.gridToFooter)).toBeLessThan(2.5);
});

test("footer drag respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  await expect(page.locator(".floor [data-drag]").first()).toHaveAttribute(
    "data-drag",
    "false",
  );
});




