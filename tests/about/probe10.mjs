// Blue group scene probe: layers, mask, headings.
// Usage: node tests/about/probe10.mjs --target local|reference --base <url> --width 1521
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
const out = arg("out", "measurements/about/probe10");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

const sel =
  target === "reference"
    ? '[class*="about-team-hero"], [class*="about-midpage-banner__hero"]'
    : ".blueScene";
const scene = page.locator(sel).first();
await scene.scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);

const data = await page.evaluate(([target, sel]) => {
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
  const root = document.querySelector(sel);
  const layers = root ? [...root.children] : [];
  const sceneBox = box(root);
  const headings = [...(root?.querySelectorAll("h2,h3") || [])].map((h) => ({
    text: (h.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30),
    box: box(h),
    rel:
      sceneBox && h
        ? {
            x: +(h.getBoundingClientRect().x - sceneBox.x).toFixed(2),
            y: +(h.getBoundingClientRect().y + scrollY - sceneBox.y).toFixed(2),
          }
        : null,
    font: cs(h, "font-size"),
    lh: cs(h, "line-height"),
    transform: cs(h, "transform"),
    top: cs(h, "top"),
    height: cs(h, "height"),
    width: cs(h, "width"),
    position: cs(h, "position"),
  }));
  return {
    scene: {
      tag: root?.tagName.toLowerCase(),
      cls: typeof root?.className === "string" ? root.className.slice(0, 80) : "",
      box: sceneBox,
      height: cs(root, "height"),
      position: cs(root, "position"),
      overflow: cs(root, "overflow"),
      padding: cs(root, "padding"),
      margin: cs(root, "margin"),
    },
    layers: layers.map((l) => ({
      tag: l.tagName.toLowerCase(),
      cls: typeof l.className === "string" ? l.className.slice(0, 50) : "",
      box: box(l),
      inset: cs(l, "inset"),
      position: cs(l, "position"),
      maskSize: cs(l, "mask-size") || cs(l, "-webkit-mask-size"),
      maskImage: (cs(l, "mask-image") || cs(l, "-webkit-mask-image") || "").slice(
        0,
        80,
      ),
      transform: cs(l, "transform"),
      src: l.tagName === "IMG" ? (l.getAttribute("src") || "").slice(-30) : null,
    })),
    headings,
  };
}, [target, sel]);

writeFileSync(`${out}/blue-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
