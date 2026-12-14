// Client-logo cell style probe.
// Usage: node tests/about/probe7.mjs --target local|reference --base <url> --width 1521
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
const out = arg("out", "measurements/about/probe7");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

const sel = target === "reference" ? "#clients, [class*='about-clients']" : "#clients";
await page.locator(sel).first().scrollIntoViewIfNeeded().catch(() => {});
await page.waitForTimeout(800);

const data = await page.evaluate((target) => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: +r.x.toFixed(2),
      y: +(r.y + scrollY).toFixed(2),
      w: +r.width.toFixed(2),
      h: +r.height.toFixed(2),
    };
  };
  const cs = (el, key) => (el ? getComputedStyle(el).getPropertyValue(key) : null);
  // Find the grid whose cells are square and >= 5 columns (desktop) or 3 (mobile).
  const grids = [...document.querySelectorAll("div,ul,section")].filter((e) => {
    const s = getComputedStyle(e);
    if (s.display !== "grid") return false;
    const cols = s.gridTemplateColumns.split(" ").filter(Boolean).length;
    return cols >= 3 && e.children.length >= 5 && e.children.length <= 30;
  });
  const best = grids
    .map((e) => ({ e, r: e.getBoundingClientRect() }))
    .sort((a, b) => b.r.width * b.r.height - a.r.width * a.r.height)[0];
  if (!best) return { grids: grids.length };
  const g = best.e;
  return {
    grid: {
      cls: typeof g.className === "string" ? g.className.slice(0, 80) : "",
      box: box(g),
      display: cs(g, "display"),
      cols: cs(g, "grid-template-columns"),
      gap: cs(g, "gap"),
      font: cs(g, "font-size"),
      padding: cs(g, "padding"),
      margin: cs(g, "margin"),
    },
    cells: [...g.children].slice(0, 10).map((c) => ({
      tag: c.tagName.toLowerCase(),
      cls: typeof c.className === "string" ? c.className.slice(0, 60) : "",
      text: (c.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30),
      box: box(c),
      font: cs(c, "font-size"),
      weight: cs(c, "font-weight"),
      family: cs(c, "font-family").slice(0, 40),
      letterSpacing: cs(c, "letter-spacing"),
      lineHeight: cs(c, "line-height"),
      bg: cs(c, "background-color"),
      radius: cs(c, "border-radius"),
      aspect: cs(c, "aspect-ratio"),
      transform: cs(c, "transform"),
    })),
  };
}, target);

writeFileSync(`${out}/cells-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
