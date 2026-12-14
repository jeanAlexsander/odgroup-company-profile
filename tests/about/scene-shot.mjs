// Element screenshots of the blue scene with parallax disabled (base layout).
// Usage: node tests/about/scene-shot.mjs --target local|reference --width 1521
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
const out = arg("out", "measurements/about/scene");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);
const sel =
  target === "reference"
    ? '[class*="about-midpage-banner__hero"]'
    : ".blueScene";
const scene = page.locator(sel).first();
await scene.scrollIntoViewIfNeeded();
await page.waitForTimeout(600);
await scene.screenshot({ path: `${out}/${target}-${width}.png` });
console.log("wrote", `${out}/${target}-${width}.png`);
await browser.close();
