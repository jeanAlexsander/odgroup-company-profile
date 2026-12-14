// Final manual-audit harness: scroll round trip, overflow, keyboard focus,
// mobile nav and reduced-motion behaviour. Read-only.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const base = "http://127.0.0.1:3107/about";
const out = "measurements/about/audit";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const report = {};

for (const [width, height] of [
  [1521, 720],
  [1440, 900],
  [390, 844],
  [360, 800],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push("console: " + m.text());
  });
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);

  const before = await page.evaluate(() => ({
    scrollY,
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }));

  await page.evaluate(() => window.scrollTo(0, 1790));
  await page.waitForTimeout(1600);
  const mid = await page.evaluate(() => scrollY);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1800);
  const back = await page.evaluate(() => scrollY);

  const nav = await page.evaluate(() => {
    const links = [...document.querySelectorAll("nav a")].map((a) => {
      const r = a.getBoundingClientRect();
      return {
        text: a.textContent?.trim(),
        x: +r.x.toFixed(1),
        right: +r.right.toFixed(1),
        visible: r.width > 0 && r.height > 0,
      };
    });
    const brand = document.querySelector(".brand")?.getBoundingClientRect();
    const header = document.querySelector("header")?.getBoundingClientRect();
    return {
      links,
      brandRight: brand ? +brand.right.toFixed(1) : null,
      headerBottom: header ? +header.bottom.toFixed(1) : null,
      minX: Math.min(...links.map((l) => l.x)),
      maxRight: Math.max(...links.map((l) => l.right)),
    };
  });

  // Tab through the first 8 focusable elements and record the visible focus ring.
  const focus = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    focus.push(
      await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          label:
            el.getAttribute("aria-label") ||
            el.textContent?.trim().slice(0, 24),
          outline: s.outlineStyle + " " + s.outlineWidth + " " + s.outlineColor,
          inViewport: r.top < innerHeight && r.bottom > 0,
        };
      }),
    );
  }

  const film = await page.evaluate(() => {
    const el = document.querySelector(".film");
    return el ? getComputedStyle(el).animationName : null;
  });

  report[width] = { before, mid, back, nav, focus, film, errors };
  await page.close();
}

// Reduced motion: glyph drag must be off, Lenis absent, gallery static.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const state = await page.evaluate(() => {
    const glyph = document.querySelector(".floor div");
    let drag = null;
    if (glyph) {
      const key = Object.keys(glyph).find((k) => k.startsWith("__reactFiber"));
      let fiber = key ? glyph[key] : null;
      while (fiber && drag === null) {
        if (fiber.memoizedProps && "drag" in fiber.memoizedProps) {
          drag = fiber.memoizedProps.drag;
        }
        fiber = fiber.return;
      }
    }
    return {
      lenis: document.documentElement.classList.contains("lenis"),
      drag,
      film: getComputedStyle(document.querySelector(".film")).animationName,
      floorAriaHidden: document.querySelector(".floor")?.getAttribute("aria-hidden"),
    };
  });
  report.reducedMotion = { ...state, errors };
  await page.close();
}

// Normal motion: drag must be on for the decorative glyphs only.
{
  const page = await browser.newPage({ viewport: { width: 1521, height: 720 } });
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(600);
  report.motion = await page.evaluate(() => {
    const glyph = document.querySelector(".floor div");
    let drag = null;
    const key = Object.keys(glyph).find((k) => k.startsWith("__reactFiber"));
    let fiber = key ? glyph[key] : null;
    while (fiber && drag === null) {
      if (fiber.memoizedProps && "drag" in fiber.memoizedProps) {
        drag = fiber.memoizedProps.drag;
      }
      fiber = fiber.return;
    }
    return { drag, lenis: document.documentElement.classList.contains("lenis") };
  });
  await page.close();
}

writeFileSync(out + "/audit.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
await browser.close();
