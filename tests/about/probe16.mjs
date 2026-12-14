// Mobile profiles + footer typography probe.
// Usage: node tests/about/probe16.mjs --target local|reference --width 390
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const target = arg("target", "local");
const width = Number(arg("width", "390"));
const height = width > 760 ? 900 : 844;
const base =
  target === "reference"
    ? "https://www.humaan.com/about"
    : "http://127.0.0.1:3107/about";
const out = arg("out", "measurements/about/probe16");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(2000);
await page.evaluate(() => document.fonts.ready);
await page.evaluate(async () => {
  const step = innerHeight * 0.7;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(800);

const data = await page.evaluate((target) => {
  const ref = target === "reference";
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
  const info = (el) => {
    if (!el) return null;
    return {
      tag: el.tagName.toLowerCase(),
      cls: typeof el.className === "string" ? el.className.slice(0, 70) : "",
      box: box(el),
      display: cs(el, "display"),
      cols: cs(el, "grid-template-columns"),
      gap: cs(el, "gap"),
      mt: cs(el, "margin-top"),
      mb: cs(el, "margin-bottom"),
      pt: cs(el, "padding-top"),
      pb: cs(el, "padding-bottom"),
      pl: cs(el, "padding-left"),
      pr: cs(el, "padding-right"),
      font: cs(el, "font-size"),
      lh: cs(el, "line-height"),
      ls: cs(el, "letter-spacing"),
      radius: cs(el, "border-radius"),
      borderTop: cs(el, "border-top"),
      bg: cs(el, "background-color"),
      transform: cs(el, "transform"),
      text: el.children.length ? null : (el.textContent || "").trim().slice(0, 40),
    };
  };
  const q = (s) => document.querySelector(s);
  const qa = (s) => [...document.querySelectorAll(s)];

  const team = ref ? q('div[class$="about-team"]') : q(".profiles");
  const cards = ref
    ? qa('div[class$="team-card"]').slice(0, 5)
    : qa(".profiles figure").slice(0, 5);
  const cardCols = ref
    ? qa('[class*="team__column"]').map(info)
    : qa(".profiles .col").map(info);
  const cardPill = (c) =>
    ref ? c.querySelector('[class$="team-card__pill"]') : c.querySelector("figcaption");
  const cardName = (c) =>
    ref ? c.querySelector('[class$="team-card__name"]') : c.querySelector("figcaption b");

  const footer = q("footer");
  const heading = ref ? q('[class*="footer__heading"]') : q(".cta");
  const headingKids =
    heading && ref
      ? [...heading.querySelectorAll("*")].slice(0, 8).map(info)
      : heading
        ? [...heading.childNodes]
            .filter((n) => n.nodeType === 1)
            .map(info)
        : [];
  const headingText = heading
    ? [...heading.querySelectorAll("*")]
        .filter((e) => !e.children.length && (e.textContent || "").trim())
        .slice(0, 6)
        .map(info)
    : [];
  const locs = ref ? q('[class*="footer-columns"]') : q(".locations");
  const locKids = locs ? [...locs.children].map(info) : [];
  const locTexts = locs
    ? [...locs.querySelectorAll("*")].filter((e) => !e.children.length).slice(0, 12).map(info)
    : [];
  const bottom = ref ? q('[class*="footer-bottom"]') : q(".footBar");
  const bottomKids = bottom ? [...bottom.children].map(info) : [];
  const legal = ref ? q('[class*="footer-legal"]') : null;
  const socials = ref ? q('[class*="footer-socials"]') : null;

  return {
    team: {
      root: info(team),
      cols: cardCols,
      cards: cards.map((c) => ({
        info: info(c),
        pill: info(cardPill(c)),
        name: info(cardName(c)),
      })),
      count: ref ? qa('div[class$="team-card"]').length : qa(".profiles figure").length,
    },
    footer: {
      root: info(footer),
      heading: info(heading),
      headingKids,
      headingText,
      locs: info(locs),
      locKids,
      locTexts,
      bottom: info(bottom),
      bottomKids,
      legal: info(legal),
      socials: info(socials),
    },
  };
}, target);

writeFileSync(`${out}/pf-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
