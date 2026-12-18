import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

function trackRouteAnimations(page: Page) {
  return page.addInitScript(() => {
    const count = () => {
      const root = document.documentElement;
      root.dataset.routeAnimations = String(Number(root.dataset.routeAnimations ?? 0) + 1);
    };
    const startViewTransition = document.startViewTransition?.bind(document);
    if (startViewTransition) {
      document.startViewTransition = (...args) => {
        count();
        return startViewTransition(...args);
      };
    }
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      if (this.classList.contains("route-content")) count();
      return animate.apply(this, args);
    };
  });
}

for (const width of [390, 1521]) {
  test(`navigation stays mounted across Home, About and Work at ${width}px`, async ({ page }) => {
    await trackRouteAnimations(page);
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    const html = page.locator("html");
    const face = page.getByRole("button", { name: "Change expression" });
    const homeTitle = page.getByRole("heading", { name: "Extraordinary Digital Experiences", exact: true });
    await expect(homeTitle).toBeVisible();
    await expect(page.locator(".showcase .work-card")).toHaveCount(4);
    await expect.poll(() => page.locator(".home-showcase").evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
    expect(await html.evaluate((root) => root.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(html).not.toHaveAttribute("data-route-animations", /.+/);
    await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
    await html.evaluate((root) => { root.dataset.navigationTest = "ready"; });
    await nav.evaluate((element) => { element.dataset.navigationTest = "ready"; });
    const originalBox = await nav.boundingBox();

    await face.click();
    await expect(face).toHaveAttribute("aria-pressed", "true");
    await nav.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(html).toHaveAttribute("data-route-animations", "1");
    await expect(nav.getByRole("link", { name: "About", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(nav.boundingBox()).resolves.toEqual(originalBox);
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(216, 231, 238)");

    await nav.getByRole("link", { name: "Work", exact: true }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(nav.boundingBox()).resolves.toEqual(originalBox);
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(243, 243, 233)");

    await page.locator(".work-card").first().click();
    await expect(page).toHaveURL(/\/work\/exposing-surveillance$/);
    await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page");
    await page.getByRole("link", { name: "Back to work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await nav.getByRole("link", { name: "Home", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(homeTitle).toBeVisible();
    await expect(nav).toHaveAttribute("data-navigation-test", "ready");
    await expect(html).toHaveAttribute("data-navigation-test", "ready");
    await expect(face).toHaveAttribute("aria-pressed", "true");
    await expect(nav.boundingBox()).resolves.toEqual(originalBox);
  });
}

test("hash links and category history skip the page transition", async ({ page }) => {
  await trackRouteAnimations(page);
  await page.goto("/work");
  const html = page.locator("html");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const categories = page.getByRole("navigation", { name: "Work categories" });
  await html.evaluate((root) => { root.dataset.navigationTest = "ready"; });

  await categories.getByRole("link", { name: "Not for Profit" }).click();
  await expect(page).toHaveURL(/category=not-for-profit$/);
  await expect(page.locator(".work-card")).toHaveCount(3);
  await page.goBack();
  await expect(page.locator(".work-card")).toHaveCount(16);
  await page.goForward();
  await expect(page.locator(".work-card")).toHaveCount(3);
  await expect(categories.getByRole("link", { name: "Not for Profit" })).toHaveAttribute("aria-current", "page");
  await expect(html).not.toHaveAttribute("data-route-animations", /.+/);

  const expertise = nav.getByRole("button", { name: "Expertise" });
  await expertise.click();
  await expect(expertise).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Websites", exact: true }).click();
  await expect(page).toHaveURL(/\/expertise#websites$/);
  await expect(page.locator("#websites")).toBeInViewport();
  await expect(expertise).toHaveAttribute("aria-expanded", "false");
  await expect(html).not.toHaveAttribute("data-route-animations", /.+/);

  await expertise.click();
  await nav.getByRole("link", { name: "Laravel", exact: true }).click();
  await expect(page).toHaveURL(/\/expertise#laravel$/);
  await expect(page.locator("#laravel")).toBeInViewport();
  await expect(html).not.toHaveAttribute("data-route-animations", /.+/);
  await expect(html).toHaveAttribute("data-navigation-test", "ready");
});

test("rapid navigation settles on the last requested route", async ({ page }) => {
  await trackRouteAnimations(page);
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.evaluate((element) => {
    Array.from(element.querySelectorAll<HTMLAnchorElement>("a"))
      .filter((link) => link.textContent === "About" || link.textContent === "Work")
      .forEach((link) => link.click());
  });
  await expect(page).toHaveURL(/\/work$/);
  await expect(nav.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(page.locator(".route-content")).toHaveCSS("transform", "none");
  await expect(page.locator(".route-content")).toHaveCSS("opacity", "1");
});

test("reduced motion skips path animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await trackRouteAnimations(page);
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator("html")).not.toHaveAttribute("data-route-animations", /.+/);
  await expect(page.locator(".route-content")).toHaveCSS("transform", "none");
});
