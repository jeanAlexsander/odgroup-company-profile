// Profiles (team grid) + footer geometry probe.
// Usage: node tests/about/probe14.mjs --target local|reference --width 1521
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const target = arg("target", "local");
const width = Number(arg("width", "1521"));
const height = width > 760 ? 900 : 844;
const base =
  target === "reference"
    ? "https://www.humaan.com/about"
    : "http://127.0.0.1:3107/about";
const out = arg("out", "measurements/about/probe14");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(2000);
await page.evaluate(() => document.fonts.ready);
// Walk the page to trigger lazy media, then return to the top.
await page.evaluate(async () => {
  const step = innerHeight * 0.8;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(1500);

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
  const cs = (el, k) => (el ? getComputedStyle(el).getPropertyValue(k) : null);
  const info = (el) => ({
    tag: el.tagName.toLowerCase(),
    cls: typeof el.className === "string" ? el.className.slice(0, 70) : "",
    id: el.id || null,
    box: box(el),
    mt: cs(el, "margin-top"),
    mb: cs(el, "margin-bottom"),
    pt: cs(el, "padding-top"),
    pb: cs(el, "padding-bottom"),
    pl: cs(el, "padding-left"),
    pr: cs(el, "padding-right"),
    gap: cs(el, "gap"),
    display: cs(el, "display"),
    cols: cs(el, "grid-template-columns"),
    rows: cs(el, "grid-template-rows"),
    font: cs(el, "font-size"),
    lh: cs(el, "line-height"),
    transform: cs(el, "transform"),
    top: cs(el, "top"),
    bottom: cs(el, "bottom"),
    position: cs(el, "position"),
  });
  const main = document.querySelector("main");
  const footer = document.querySelector("footer");
  const teamSel = target === "reference" ? '[class*="about-team"]' : ".profiles";
  const team = document.querySelector(teamSel);
  const teamRoot = target === "reference" ? team?.closest("section") : team;
  const teamKids = team ? [...team.children].map(info) : [];
  const figures = team ? [...team.querySelectorAll("figure")] : [];
  const figInfo = figures.slice(0, 8).map((f) => ({
    box: box(f),
    radius: cs(f, "border-radius"),
    mb: cs(f, "margin-bottom"),
    col: box(f.parentElement),
    caption: (() => {
      const c = f.querySelector("figcaption");
      if (!c) return null;
      const s = getComputedStyle(c.querySelector("*") || c);
      return {
        box: box(c),
        font: s.fontSize,
        pad: s.padding,
        bottom: getComputedStyle(c).bottom,
        radius: getComputedStyle(c).borderRadius,
        bg: getComputedStyle(c).backgroundColor,
      };
    })(),
  }));
  const cols = team
    ? [...team.children].map((c) => ({
        box: box(c),
        display: cs(c, "display"),
        children: c.children.length,
      }))
    : [];
  const footerInfo = footer
    ? [...footer.querySelectorAll(":scope > *, :scope > * > *")]
        .slice(0, 40)
        .map(info)
    : [];
  return {
    mainKids: main ? [...main.children].map(info) : [],
    teamRoot: info(teamRoot),
    team: info(team),
    teamKids,
    cols,
    figs: figInfo,
    footer: info(footer),
    footerInfo,
    footerHTML: footer ? footer.outerHTML.slice(0, 3500) : null,
  };
}, target);

writeFileSync(`${out}/profiles-footer-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
