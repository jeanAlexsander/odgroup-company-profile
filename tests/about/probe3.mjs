// Settled-section probe: scroll each section into view, wait for waypoint
// motion, then measure layout boxes (transforms included as they settle).
// Usage: node tests/about/probe3.mjs --target local|reference --base <url> --width 1521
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
const out = arg("out", "measurements/about/probe3");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

const measure = ([target, kind]) => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: +r.x.toFixed(2),
      y: +(r.y + scrollY).toFixed(2),
      vy: +r.y.toFixed(2),
      w: +r.width.toFixed(2),
      h: +r.height.toFixed(2),
    };
  };
  const cs = (el, key) => (el ? getComputedStyle(el).getPropertyValue(key) : null);
  const first = (sel) => document.querySelector(sel);
  const byText = (sel, re) =>
    [...document.querySelectorAll(sel)].find((e) =>
      re.test((e.textContent || "").replace(/\s+/g, " ")),
    );
  if (kind === "quotes") {
    const q =
      target === "reference"
        ? first('[class*="about-testimonials"]')
        : first(".quotes");
    const b = q?.querySelector("blockquote");
    const tools =
      q?.querySelector(".quoteTools") || q?.querySelector('[class*="controls"]');
    return {
      section: {
        box: box(q),
        padding: cs(q, "padding"),
        width: cs(q, "width"),
        margin: cs(q, "margin"),
        gap: cs(q, "row-gap"),
        display: cs(q, "display"),
      },
      blockquote: {
        box: box(b),
        font: cs(b, "font-size"),
        lh: cs(b, "line-height"),
        min: cs(b, "min-height"),
        margin: cs(b, "margin"),
      },
      tools: {
        box: box(tools),
        display: cs(tools, "display"),
        margin: cs(tools, "margin"),
        gap: cs(tools, "gap"),
        buttons:
          target === "reference"
            ? [...(tools?.querySelectorAll("button, a") || [])]
                .slice(0, 4)
                .map((e) => ({ box: box(e), bg: cs(e, "background-color") }))
            : [...(tools?.querySelectorAll("button") || [])]
                .slice(0, 4)
                .map((e) => ({ box: box(e), bg: cs(e, "background-color") })),
      },
    };
  }
  if (kind === "team") {
    const t =
      target === "reference"
        ? [...document.querySelectorAll('[class*="about-team"]')].find((e) =>
            e.querySelector('[class*="team-card"]'),
          )
        : first("#people");
    const cards = [
      ...(t?.querySelectorAll(
        target === "reference" ? '[class*="team-card"]' : "figure",
      ) || []),
    ];
    return {
      section: {
        box: box(t),
        padding: cs(t, "padding"),
        display: cs(t, "display"),
        cols: cs(t, "grid-template-columns"),
        gap: cs(t, "gap"),
      },
      cards: cards.slice(0, 5).map((c) => {
        const r = c.getBoundingClientRect();
        return {
          box: box(c),
          transform: getComputedStyle(c).transform,
          image: box(c.querySelector("img")),
          caption: box(c.querySelector("figcaption, [class*='pill']")),
          radius: cs(c, "border-radius"),
          wRatio: +(r.width / innerWidth).toFixed(3),
        };
      }),
    };
  }
  const f = first("footer");
  return {
    section: {
      box: box(f),
      padding: cs(f, "padding"),
      height: cs(f, "height"),
      minHeight: cs(f, "min-height"),
    },
    cta: box(f?.querySelector(target === "reference" ? "h2, .cta" : ".cta")),
    floor: box(
      f?.querySelector(target === "reference" ? '[class*="floor"]' : ".floor"),
    ),
    locations: box(
      f?.querySelector(
        target === "reference"
          ? '[class*="footer"] nav, [class*="locations"]'
          : ".locations",
      ),
    ),
    bar: box(
      f?.querySelector(
        target === "reference"
          ? '[class*="bottom"], [class*="footBar"]'
          : ".footBar",
      ),
    ),
  };
};

const results = {};
for (const kind of ["quotes", "team", "footer"]) {
  const sel =
    target === "reference"
      ? kind === "quotes"
        ? '[class*="about-testimonials"]'
        : kind === "team"
          ? '[class*="about-team"]'
          : "footer"
      : kind === "quotes"
        ? ".quotes"
        : kind === "team"
          ? "#people"
          : "footer";
  const el = page.locator(sel).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  results[kind] = await page.evaluate(measure, [target, kind]);
  await page.screenshot({
    path: `${out}/settled-${target}-${width}-${kind}.png`,
  });
}

writeFileSync(
  `${out}/settled-${target}-${width}.json`,
  JSON.stringify({ target, base, width, height, results }, null, 2),
);
console.log("wrote", `${out}/settled-${target}-${width}.json`);
await browser.close();
