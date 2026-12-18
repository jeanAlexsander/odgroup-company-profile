import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", title: ".home h1" },
  { path: "/about", title: ".hero h1" },
  { path: "/work", title: "#work-hero h1" },
  { path: "/brands/nava-hotel", title: "#entity-title" },
];
const firstLetter = ".motion-word > span";
const curtain = ".intro-curtain";
const card = ".work-card";

for (const { path, title } of pages) {
  for (const width of [390, 1521]) {
    test(`${path} keeps its initial heading after the intro at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.addInitScript((selector) => {
        const capture = new MutationObserver(() => {
          const heading = document.querySelector(selector);
          if (!heading) return;
          heading.setAttribute("data-initial-heading", "");
          capture.disconnect();
        });
        capture.observe(document, { childList: true, subtree: true });
      }, title);
      await page.goto(path);
      const intro = page.locator(curtain);
      const heading = page.locator(title);
      await expect(intro).toHaveCSS("position", "fixed");
      await expect(intro).toHaveCSS("animation-duration", "0.9s");
      await expect(intro).toBeHidden();
      await expect(heading).toHaveAttribute("data-initial-heading", "");
      await expect(heading.locator(firstLetter).first()).toHaveCSS("opacity", "1");
    });
  }
}

for (const { path, title } of pages.filter(({ path }) => path === "/work" || path.startsWith("/brands/"))) {
  test(`${path} keeps fallback content visible during late hydration`, async ({ page }) => {
    await page.setViewportSize({ width: 1521, height: 1000 });
    let releaseScripts!: () => void;
    const scripts = new Promise<void>((resolve) => { releaseScripts = resolve; });
    await page.route("**/_next/static/**/*.js", async (route) => {
      await scripts;
      await route.continue();
    });

    try {
      await page.goto(path, { waitUntil: "commit" });
      const text = page.locator(title).locator(firstLetter).first();
      const block = page.locator(path === "/work" ? card : ".entity-hero-copy [data-reveal='up']").first();
      await expect(text).toHaveCSS("opacity", "1");
      await expect(block).toHaveCSS("opacity", "1");
      await expect(block).not.toHaveAttribute("data-shown", "");
      const sample = await text.evaluateHandle((letter, selector) => {
        const block = document.querySelector(selector)!;
        const readings = { lowestOpacity: 1, connected: true };
        const read = () => {
          readings.lowestOpacity = Math.min(
            readings.lowestOpacity,
            Number(getComputedStyle(letter).opacity),
            Number(getComputedStyle(block).opacity),
          );
          readings.connected &&= letter.isConnected && block.isConnected;
          requestAnimationFrame(read);
        };
        requestAnimationFrame(read);
        return readings;
      }, path === "/work" ? card : ".entity-hero-copy [data-reveal='up']");
      releaseScripts();
      await expect(block).toHaveAttribute("data-shown", "");
      await expect(block).not.toHaveAttribute("data-reveal-ready", "");
      await expect(text.locator("xpath=ancestor::*[@data-reveal][1]"))
        .toHaveAttribute("data-shown", "");
      expect(await sample.jsonValue()).toEqual({ lowestOpacity: 1, connected: true });
    } finally {
      releaseScripts();
    }
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, title } of pages) {
    test(`${path} renders readable content`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator(curtain)).toBeHidden();
      await expect(page.locator(title).locator(firstLetter).first()).toHaveCSS("opacity", "1");
      for (const selector of path === "/work" ? [card] : path.startsWith("/brands/")
        ? [".hero-stage", ".parallax-image", ".entity-section-head", ".highlight-card"] : []) {
        await expect(page.locator(selector).first()).toHaveCSS("opacity", "1");
      }
    });
  }
});

test("filtered Work cards reveal at the viewport edge and stay shown", async ({ page }) => {
  await page.goto("/work");
  const first = page.locator(card).first();
  await expect(first).toHaveAttribute("data-reveal-ready", "");
  const original = await first.elementHandle();
  await page.getByRole("navigation", { name: "Work categories" })
    .getByRole("link", { name: "Not for Profit", exact: true }).click();
  await expect(page.locator(card)).toHaveCount(3);
  expect(await original!.evaluate((element) => element.isConnected)).toBe(false);
  const last = page.locator(card).last();
  await expect(last).toHaveAttribute("data-reveal-ready", "");
  await expect(last).toHaveCSS("opacity", "0");
  await last.evaluate((element) => {
    window.scrollTo(0, scrollY + element.getBoundingClientRect().top - innerHeight + 8);
  });
  await expect(last).toHaveAttribute("data-shown", "");
  await expect(last).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(last).not.toBeInViewport();
  await expect(last).toHaveCSS("opacity", "1");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveCSS("opacity", "1");
});

test("keyboard focus shows an unrevealed Work card immediately", async ({ page }) => {
  await page.goto("/work");
  const cards = page.locator(card);
  const next = cards.nth(8);
  await expect(next).toHaveAttribute("data-reveal-ready", "");
  await expect(next).toHaveCSS("opacity", "0");
  await cards.nth(7).evaluate((element) => (element as HTMLElement).focus({ preventScroll: true }));
  await page.keyboard.press("Tab");
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("data-shown", "");
  await expect(next).toHaveCSS("opacity", "1");
  await expect(next).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Tab");
  await expect(next).toHaveCSS("opacity", "1");
});

test("entity section links and direct hash loads reveal the destination", async ({ page }) => {
  const path = "/brands/nava-hotel";
  await page.goto(path);
  await page.getByRole("link", { name: /Lokasi & kontak/ }).click();
  await expect(page).toHaveURL(/#lokasi$/);
  const destination = page.locator("#lokasi .entity-section-head");
  await expect(destination).toBeInViewport();
  await expect(destination).toHaveCSS("opacity", "1");
  await page.reload();
  await expect(destination).toBeInViewport();
  await expect(destination).toHaveCSS("opacity", "1");
});

test("client-side navigation retains the completed intro", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator(curtain);
  await expect(intro).toBeHidden();
  const completed = await intro.evaluateHandle((element) => element.getAnimations()[0]);
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const [name, path, title] of [
    ["About", "/about", ".hero h1"],
    ["Work", "/work", "#work-hero h1"],
    ["Home", "/", ".home h1"],
  ]) {
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(intro).toBeHidden();
    expect(await intro.evaluate((element, animation) => element.getAnimations()[0] === animation, completed))
      .toBe(true);
    await expect(page.locator(title).locator(firstLetter).first()).toHaveCSS("opacity", "1");
  }
});

test("reduced motion skips the intro and reveals cards without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  const last = page.locator(card).last();
  await expect(page.locator(curtain)).toBeHidden();
  await expect(last).toHaveAttribute("data-shown", "");
  await expect(last).toHaveCSS("opacity", "1");
  await expect(last).toHaveCSS("animation-name", "none");
});

test("without IntersectionObserver, hydrated content stays visible", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => { Reflect.deleteProperty(window, "IntersectionObserver"); });
  for (const { path, title } of pages) {
    await page.goto(path);
    const letter = page.locator(title).locator(firstLetter).first();
    await expect(letter.locator("xpath=ancestor::*[@data-reveal][1]")).toHaveAttribute("data-shown", "");
    await expect(letter).toHaveCSS("opacity", "1");
  }
  expect(errors).toEqual([]);
});
