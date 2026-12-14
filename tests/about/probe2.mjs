// Focused section probe for the remaining refinement tasks.
// Usage: node tests/about/probe2.mjs --target local|reference --base <url> --width 1521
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
const out = arg("out", "measurements/about/probe2");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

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
  const props = (el, keys) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    return Object.fromEntries(keys.map((k) => [k, cs.getPropertyValue(k)]));
  };
  const P = [
    "display",
    "grid-template-columns",
    "gap",
    "padding",
    "margin",
    "width",
    "max-width",
    "font-size",
    "line-height",
    "min-height",
    "aspect-ratio",
    "border-radius",
    "position",
    "top",
    "bottom",
    "left",
    "right",
    "overflow-x",
  ];
  const textOf = (el) => (el?.textContent || "").replace(/\s+/g, " ").trim();
  const byText = (sel, re) =>
    [...document.querySelectorAll(sel)].find((e) => re.test(textOf(e)));
  const first = (sel) => document.querySelector(sel);

  let sectionClients, sectionCaps, sectionQuotes, sectionTeam, sectionFooter;
  if (target === "reference") {
    sectionClients = [...document.querySelectorAll('[class*="about-logos"]')].find(
      (e) => e.querySelector('[class*="logo-grid"]'),
    );
    sectionCaps = [...document.querySelectorAll('[class*="about-capabilities"]')].find(
      (e) => e.querySelector("ul"),
    );
    sectionQuotes = first('[class*="about-testimonials"]');
    sectionTeam = [...document.querySelectorAll('[class*="about-team"]')].find(
      (e) => e.querySelector('[class*="team-card"]'),
    );
    sectionFooter = first("footer");
  } else {
    sectionClients = first("#clients");
    sectionCaps = first("#expertise");
    sectionQuotes = first(".quotes");
    sectionTeam = first("#people");
    sectionFooter = first("footer");
  }

  const clientsGrid =
    sectionClients?.querySelector('[class*="logo-grid"]') ||
    sectionClients?.querySelector(".logos");
  const clientsHeading =
    sectionClients?.querySelector("h2") ||
    sectionClients?.querySelector(".statement");
  const capLists =
    sectionCaps?.querySelector(".lists") ||
    sectionCaps?.querySelector('[class*="lists"]') ||
    [...(sectionCaps?.querySelectorAll("ul") || [])]
      .map((u) => u.parentElement)
      .find((p, i, a) => a.indexOf(p) === i);
  const capHeading =
    sectionCaps?.querySelector("h2") || sectionCaps?.querySelector(".statement");
  const quoteBlock = sectionQuotes?.querySelector("blockquote");
  const quoteTools =
    sectionQuotes?.querySelector(".quoteTools") ||
    sectionQuotes?.querySelector('[class*="controls"]');

  const cellSel =
    target === "reference" ? '[class*="logo-grid"] > *' : ".logos > div";
  const cells = [...(sectionClients?.querySelectorAll(cellSel) || [])].slice(0, 8);
  const capRows = capLists ? [...capLists.children].slice(0, 14) : [];

  const teamCards = [
    ...(sectionTeam?.querySelectorAll(
      target === "reference" ? '[class*="team-card"]' : "figure",
    ) || []),
  ].slice(0, 6);

  return {
    clients: {
      section: { box: box(sectionClients), ...props(sectionClients, P) },
      heading: { box: box(clientsHeading), ...props(clientsHeading, P) },
      grid: { box: box(clientsGrid), ...props(clientsGrid, P) },
      cells: cells.map((c) => ({ box: box(c), ...props(c, P) })),
    },
    capabilities: {
      section: { box: box(sectionCaps), ...props(sectionCaps, P) },
      heading: { box: box(capHeading), ...props(capHeading, P) },
      lists: { box: box(capLists), ...props(capLists, P) },
      rows: capRows.map((r) => ({
        box: box(r),
        ...props(r, P),
        childCount: r.children.length,
        text: textOf(r).slice(0, 40),
      })),
    },
    quotes: {
      section: { box: box(sectionQuotes), ...props(sectionQuotes, P) },
      blockquote: { box: box(quoteBlock), ...props(quoteBlock, P) },
      tools: { box: box(quoteTools), ...props(quoteTools, P) },
    },
    team: {
      section: { box: box(sectionTeam), ...props(sectionTeam, P) },
      cards: teamCards.map((c) => ({
        box: box(c),
        ...props(c, P),
        img: box(c.querySelector("img")),
      })),
    },
    footer: {
      section: { box: box(sectionFooter), ...props(sectionFooter, P) },
      cta: box(
        sectionFooter?.querySelector(
          target === "reference"
            ? '[class*="footer__heading"], a[class*="cta"], [class*="cta"]'
            : ".cta",
        ),
      ),
      floor: box(
        sectionFooter?.querySelector(target === "reference" ? '[class*="floor"]' : ".floor"),
      ),
      locations: box(
        sectionFooter?.querySelector(
          target === "reference" ? '[class*="footer"] nav, [class*="locations"]' : ".locations",
        ),
      ),
      bar: box(
        sectionFooter?.querySelector(
          target === "reference" ? '[class*="footer"] [class*="bottom"], [class*="footBar"]' : ".footBar",
        ),
      ),
    },
  };
}, target);

writeFileSync(
  `${out}/probe-${target}-${width}.json`,
  JSON.stringify({ target, base, width, height, data }, null, 2),
);
console.log("wrote", `${out}/probe-${target}-${width}.json`);
await browser.close();
