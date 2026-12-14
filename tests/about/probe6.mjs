// Capabilities list geometry probe.
// Usage: node tests/about/probe6.mjs --target local|reference --base <url> --width 390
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
const out = arg("out", "measurements/about/probe6");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(target === "reference" ? 2500 : 1200);
await page.evaluate(() => document.fonts.ready);

await page
  .locator(target === "reference" ? 'h2, h3, [class*="capabilit"]' : "#expertise")
  .first()
  .scrollIntoViewIfNeeded()
  .catch(() => {});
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
  const titles = [
    "Strategy & UX",
    "Design",
    "Development",
    "Technology",
    "Optimisation",
    "Support",
  ];
  const all = [...document.querySelectorAll("h1,h2,h3,h4,h5,strong,b,span,div,p")];
  const groups = titles.map((t) => {
    const el = all.find(
      (e) =>
        (e.textContent || "").replace(/\s+/g, " ").trim() === t &&
        e.children.length === 0,
    );
    const host = el?.closest("section,div,article,li") || el;
    return {
      title: t,
      titleBox: box(el),
      titleFont: cs(el, "font-size"),
      titleLH: cs(el, "line-height"),
      hostBox: box(host),
      hostTag: host?.tagName.toLowerCase(),
      hostClass:
        typeof host?.className === "string" ? host.className.slice(0, 60) : "",
    };
  });
  // Find the list container: nearest common ancestor with several matching titles.
  const anchors = groups.map((g) => g.titleBox && g.title).filter(Boolean);
  let listBox = null;
  const firstTitleEl = all.find(
    (e) =>
      (e.textContent || "").replace(/\s+/g, " ").trim() === "Strategy & UX" &&
      e.children.length === 0,
  );
  if (firstTitleEl) {
    let p = firstTitleEl;
    for (let i = 0; i < 6 && p; i++, p = p.parentElement) {
      const txt = (p.textContent || "").replace(/\s+/g, " ");
      if (titles.every((t) => txt.includes(t))) {
        listBox = {
          tag: p.tagName.toLowerCase(),
          cls: typeof p.className === "string" ? p.className.slice(0, 80) : "",
          box: box(p),
          display: cs(p, "display"),
          cols: cs(p, "grid-template-columns"),
          gap: cs(p, "gap"),
          margin: cs(p, "margin"),
          padding: cs(p, "padding"),
          width: cs(p, "width"),
        };
        break;
      }
    }
  }
  // Section: ancestor of the list with the capabilities statement.
  let section = null;
  if (listBox) {
    let p = firstTitleEl?.parentElement;
    for (let i = 0; i < 12 && p; i++, p = p.parentElement) {
      const txt = (p.textContent || "").replace(/\s+/g, " ");
      if (/capabilit/i.test(txt) && p.getBoundingClientRect().width > 300) {
        section = {
          tag: p.tagName.toLowerCase(),
          cls: typeof p.className === "string" ? p.className.slice(0, 80) : "",
          box: box(p),
          display: cs(p, "display"),
          cols: cs(p, "grid-template-columns"),
          gap: cs(p, "gap"),
          margin: cs(p, "margin"),
          padding: cs(p, "padding"),
          width: cs(p, "width"),
        };
        break;
      }
    }
  }
  const firstList = firstTitleEl?.parentElement?.querySelector("ul,ol");
  const li = firstList?.querySelector("li");
  return {
    target,
    viewport: { w: innerWidth, h: innerHeight, cw: document.documentElement.clientWidth },
    section,
    listBox,
    groups,
    firstList: {
      box: box(firstList),
      font: cs(firstList, "font-size"),
      lh: cs(firstList, "line-height"),
      color: cs(firstList, "color"),
      listStyle: cs(firstList, "list-style"),
      margin: cs(firstList, "margin"),
      padding: cs(firstList, "padding"),
    },
    firstLi: {
      box: box(li),
      font: cs(li, "font-size"),
      lh: cs(li, "line-height"),
      margin: cs(li, "margin"),
      padding: cs(li, "padding"),
    },
  };
}, target);

writeFileSync(`${out}/lists-${target}-${width}.json`, JSON.stringify(data, null, 2));
console.log(JSON.stringify(data, null, 1));
await browser.close();
