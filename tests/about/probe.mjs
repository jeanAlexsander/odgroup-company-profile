// Layout probe: computed styles and geometry for the sections that still
// need refinement. Read-only; useful for comparing local vs reference.
// Usage: node tests/about/probe.mjs --target local|reference --base <url> --width 1521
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
const out = arg("out", "measurements/about/probe");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

const data = await page.evaluate((target) => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: +r.x.toFixed(2),
      y: +(r.y + scrollY).toFixed(2),
      w: +r.width.toFixed(2),
      h: +r.height.toFixed(2),
    };
  };
  const info = (el, props = []) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    const base = {
      tag: el.tagName.toLowerCase(),
      cls: typeof el.className === "string" ? el.className : "",
      text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 70),
      box: rect(el),
    };
    for (const p of props) base[p] = cs.getPropertyValue(p);
    return base;
  };
  const STYLE_PROPS = [
    "display",
    "grid-template-columns",
    "column-gap",
    "row-gap",
    "gap",
    "padding",
    "margin",
    "width",
    "max-width",
    "aspect-ratio",
    "font-size",
    "line-height",
    "font-weight",
    "letter-spacing",
    "min-height",
    "border-radius",
    "overflow-x",
  ];
  const tree = (root, depth, maxDepth) => {
    if (!root || depth > maxDepth) return null;
    const kids = [...root.children]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      })
      .slice(0, 14);
    return {
      ...info(root, STYLE_PROPS),
      children: kids.map((k) => tree(k, depth + 1, maxDepth)),
    };
  };
  const byText = (sel, re) =>
    [...document.querySelectorAll(sel)].find((e) =>
      re.test((e.textContent || "").replace(/\s+/g, " ")),
    );
  const first = (sel) => document.querySelector(sel);

  let result;
  if (target === "reference") {
    const clientsHeading = byText("h2", /Since 2010/i);
    const clients = clientsHeading?.closest('[class*="about-logos"]');
    const clientsGrid = clients?.querySelector('[class*="logo-grid"]');
    const capHeading = byText("h2", /capabilities/i);
    const capabilities = capHeading?.closest('[class*="about-capabilities"]');
    const capGrid = capabilities?.querySelector(
      '[class*="lists"], [class*="list"], ul',
    );
    const quotes = first('[class*="about-testimonials"]');
    const blue = first('[class*="about-midpage-banner__hero"]');
    const team = [...document.querySelectorAll('[class*="about-team"]')].find(
      (e) => e.querySelector('[class*="team-card"]'),
    );
    const footer = first("footer");
    result = {
      clients: {
        section: info(clients, STYLE_PROPS),
        heading: info(clientsHeading, STYLE_PROPS),
        grid: info(clientsGrid, STYLE_PROPS),
        cells: clientsGrid
          ? [...clientsGrid.children].slice(0, 7).map((e) => info(e, STYLE_PROPS))
          : [],
      },
      capabilities: {
        section: info(capabilities, STYLE_PROPS),
        heading: info(capHeading, STYLE_PROPS),
        grid: info(capGrid, STYLE_PROPS),
        subtree: tree(capabilities, 1, 3),
      },
      quotes: {
        section: info(quotes, STYLE_PROPS),
        blockquote: info(quotes?.querySelector("blockquote"), STYLE_PROPS),
        tools: info(
          quotes?.querySelector('[class*="tools"], [class*="controls"]'),
          STYLE_PROPS,
        ),
        subtree: tree(quotes, 1, 2),
      },
      blue: {
        section: info(blue, STYLE_PROPS),
        subtree: tree(blue, 1, 2),
      },
      team: {
        section: info(team, STYLE_PROPS),
        subtree: tree(team, 1, 2),
      },
      footer: {
        section: info(footer, STYLE_PROPS),
        subtree: tree(footer, 1, 2),
      },
    };
  } else {
    const clients = first("#clients");
    const capabilities = first("#expertise");
    const quotes = first(".quotes");
    const blue = first(".blueScene");
    const team = first("#people");
    const footer = first("footer");
    result = {
      clients: {
        section: info(clients, STYLE_PROPS),
        heading: info(clients?.querySelector(".statement"), STYLE_PROPS),
        grid: info(clients?.querySelector(".logos"), STYLE_PROPS),
        cells: clients
          ? [...clients.querySelectorAll(".logos > div")]
              .slice(0, 7)
              .map((e) => info(e, STYLE_PROPS))
          : [],
      },
      capabilities: {
        section: info(capabilities, STYLE_PROPS),
        heading: info(capabilities?.querySelector(".statement"), STYLE_PROPS),
        grid: info(capabilities?.querySelector(".lists"), STYLE_PROPS),
        subtree: tree(capabilities, 1, 3),
      },
      quotes: {
        section: info(quotes, STYLE_PROPS),
        blockquote: info(quotes?.querySelector("blockquote"), STYLE_PROPS),
        tools: info(quotes?.querySelector(".quoteTools"), STYLE_PROPS),
        subtree: tree(quotes, 1, 2),
      },
      blue: {
        section: info(blue, STYLE_PROPS),
        subtree: tree(blue, 1, 2),
      },
      team: {
        section: info(team, STYLE_PROPS),
        subtree: tree(team, 1, 2),
      },
      footer: {
        section: info(footer, STYLE_PROPS),
        subtree: tree(footer, 1, 2),
      },
    };
  }
  return result;
}, target);

writeFileSync(
  `${out}/probe-${target}-${width}.json`,
  JSON.stringify({ target, base, width, height, data }, null, 2),
);
console.log(JSON.stringify({ target, width, height, data }, null, 2));
await browser.close();
