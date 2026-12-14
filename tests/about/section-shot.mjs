// Element screenshots: team section and footer.
// Usage: node tests/about/section-shot.mjs --target local|reference --width 1521
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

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
const out = arg("out", "measurements/about/sections");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(2000);
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ reducedMotion: "reduce" });
await page.evaluate(async () => {
  const step = innerHeight * 0.7;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  scrollTo(0, document.body.scrollHeight);
});
await page.waitForTimeout(1200);

const ref = target === "reference";
const team = page.locator(
  ref ? 'div[class$="about-team"]' : ".profiles",
).first();
await team.screenshot({ path: `${out}/${target}-team-${width}.png` });
const footer = page.locator("footer");
await footer.screenshot({ path: `${out}/${target}-footer-${width}.png` });
console.log("wrote", `${out}/${target}-team-${width}.png`, `${out}/${target}-footer-${width}.png`);
await browser.close();
