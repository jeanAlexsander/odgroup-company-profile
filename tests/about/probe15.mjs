// Profiles + footer geometry (reference class names and local equivalents).
// Usage: node tests/about/probe15.mjs --target local|reference --width 1521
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
const out = arg("out", "measurements/about/probe15");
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
    await new Promise((r) => setTimeout(r, 80));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(1200);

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
      cls: typeof el.className === "string" ? el.className.slice(0, 80) : "",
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
      position: cs(el, "position"),
      top: cs(el, "top"),
      bottom: cs(el, "bottom"),
      radius: cs(el, "border-radius"),
      bg: cs(el, "background-color"),
      overflow: cs(el, "overflow"),
    };
  };
  const q = (s) => document.querySelector(s);
  const qa = (s) => [...document.querySelectorAll(s)];

  const team = ref ? q('div[class$="about-team"]') : q(".profiles");
  const desktop = ref ? q('[class*="team__desktop"]') : team;
  const columns = ref
    ? qa('[class*="team__column"]')
    : qa(".profiles .col");
  const cards = ref
    ? qa('div[class$="team-card"]').slice(0, 6)
    : qa(".profiles figure").slice(0, 6);
  const cardImage = (c) => (ref ? c.querySelector("picture") : c.querySelector("img"));
  const pill = (c) =>
    ref ? c.querySelector('[class$="team-card__pill"]') : c.querySelector("figcaption");
  const pillText = (c) =>
    ref ? c.querySelector('[class$="team-card__name"]') : c.querySelector("figcaption b");
  const pillRole = (c) =>
    ref ? c.querySelector('[class$="team-card__role"]') : c.querySelector("figcaption span");

  const teamSection = ref
    ? team?.parentElement
    : q(".profiles");
  const footer = q("footer");
  const cta = ref ? q('[class*="footer__heading"]') : q(".cta");
  const ballpit = ref ? q('[class*="footer__ballpit-wrapper"]') : q(".floor");
  const floorKids = ref
    ? qa('[class*="footer__ballpit-wrapper"] > *').slice(0, 10)
    : qa(".floor > *").slice(0, 10);
  const locs = ref ? q('[class*="footer-columns"]') : q(".locations");
  const bottom = ref ? q('[class*="footer-bottom"]') : q(".footBar");
  const locKids = locs ? [...locs.children].map(info) : [];
  const bottomKids = bottom ? [...bottom.children].map(info) : [];

  return {
    team: {
      section: info(teamSection),
      root: info(team),
      desktop: info(desktop),
      columns: columns.map((c) => ({
        ...info(c),
        style: c.getAttribute("style"),
        alignSelf: cs(c, "align-self"),
      })),
      cards: cards.map((c) => ({
        info: info(c),
        image: info(cardImage(c)),
        pill: info(pill(c)),
        name: info(pillText(c)),
        role: info(pillRole(c)),
      })),
      count: ref ? qa('[class*="team-card"]').length : qa(".profiles figure").length,
    },
    footer: {
      root: info(footer),
      inner: info(ref ? q('[class*="footer__sticky-inner"]') : footer),
      cta: info(cta),
      ballpit: info(ballpit),
      floorKids: floorKids.map(info),
      locs: info(locs),
      locKids,
      bottom: info(bottom),
      bottomKids,
    },
  };
}, target);

writeFileSync(`${out}/pf-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
