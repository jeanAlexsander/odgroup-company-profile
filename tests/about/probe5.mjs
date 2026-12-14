// Inspect the capabilities subtree and capture its settled appearance.
// Usage: node tests/about/probe5.mjs --target local|reference --base <url> --width 1521
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const target = arg("target", "local");
const base = arg("base", "http://127.0.0.1:3107/about");
const width = Number(arg("width", "1521"));
const height = width > 760 ? 900 : 844;
const out = arg("out", "measurements/about/probe5");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

const sel = target === "reference" ? '[class*="about-capabilities"]' : "#expertise";
await page.locator(sel).first().scrollIntoViewIfNeeded();
await page.waitForTimeout(800);

const data = await page.evaluate((target) => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: +r.x.toFixed(1),
      y: +(r.y + scrollY).toFixed(1),
      w: +r.width.toFixed(1),
      h: +r.height.toFixed(1),
    };
  };
  const cs = (el, key) => (el ? getComputedStyle(el).getPropertyValue(key) : null);
  const heading =
    target === "reference"
      ? [...document.querySelectorAll('[class*="about-capabilities"]')].find(
          (e) => /capabilities/i.test((e.textContent || "").slice(0, 80)) && e.tagName === "H2",
        )
      : document.querySelector("#expertise .statement");
  const section =
    target === "reference"
      ? heading?.parentElement?.closest('[class*="about-capabilities"]') ||
        heading?.parentElement
      : document.querySelector("#expertise");
  const nodes = [...(section?.children || [])].map((e) => ({
    tag: e.tagName.toLowerCase(),
    cls: typeof e.className === "string" ? e.className : "",
    box: box(e),
    display: cs(e, "display"),
    cols: cs(e, "grid-template-columns"),
    gap: cs(e, "gap"),
    margin: cs(e, "margin"),
    padding: cs(e, "padding"),
    text: (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
  }));
  const grid = [...(section?.querySelectorAll("*") || [])].find(
    (e) => getComputedStyle(e).display === "grid" && e !== section,
  );
  const cells = grid
    ? [...grid.children].map((e) => ({
        tag: e.tagName.toLowerCase(),
        cls: typeof e.className === "string" ? e.className : "",
        box: box(e),
        cols: cs(e, "grid-template-columns"),
        gap: cs(e, "gap"),
        font: cs(e, "font-size"),
        text: (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30),
        kids: e.children.length,
      }))
    : [];
  return {
    section: { box: box(section), display: cs(section, "display"), cols: cs(section, "grid-template-columns"), gap: cs(section, "gap"), margin: cs(section, "margin") },
    nodes,
    grid: grid
      ? {
          tag: grid.tagName.toLowerCase(),
          cls: typeof grid.className === "string" ? grid.className : "",
          box: box(grid),
          cols: cs(grid, "grid-template-columns"),
          gap: cs(grid, "gap"),
          font: cs(grid, "font-size"),
        }
      : null,
    cells,
  };
}, target);

writeFileSync(`${out}/caps-${target}-${width}.json`, JSON.stringify(data, null, 2));
await page.locator(sel).first().screenshot({
  path: `${out}/caps-${target}-${width}.png`,
});
console.log(JSON.stringify(data, null, 1).slice(0, 6000));
await browser.close();
