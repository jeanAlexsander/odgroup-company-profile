// Measure the /work reference and local page with the same DOM probes.
// Usage: node tests/work/measure.mjs --target local|reference --base <url> --out <dir>
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const get = (k, d) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : d;
};
const target = get("--target", "local");
const base = get("--base", "http://127.0.0.1:3107/work");
const out = get("--out", "measurements/work/measure");
const sizes = [
  [1521, 720],
  [1440, 900],
  [390, 844],
];
mkdirSync(out, { recursive: true });

const parsePx = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
};

const browser = await chromium.launch();
const all = [];
for (const [width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  const consoleErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 500));
  });
  page.on("pageerror", (e) => consoleErrors.push("pageerror: " + e.message));
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);

  // Walk the page so lazy images and scroll reveals settle.
  await page.evaluate(async () => {
    const step = Math.max(320, innerHeight * 0.75);
    const max = document.documentElement.scrollHeight;
    for (let y = 0; y <= max; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  });
  await page.evaluate(async () => {
    await Promise.all(
      [...document.querySelectorAll("img")].map((img) =>
        img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
      ),
    );
  });
  await page.waitForTimeout(500);

  const metrics = await page.evaluate(() => {
    const abs = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: +(r.x + scrollX).toFixed(2),
        y: +(r.y + scrollY).toFixed(2),
        w: +r.width.toFixed(2),
        h: +r.height.toFixed(2),
      };
    };
    const cs = (el) => getComputedStyle(el);
    const box = (el) => {
      if (!el) return null;
      const r = abs(el);
      const s = cs(el);
      return {
        ...r,
        display: s.display,
        font: s.fontSize,
        lh: s.lineHeight,
        ls: s.letterSpacing,
        pad: s.padding,
        margin: s.margin,
        gap: s.gap,
        cols: s.gridTemplateColumns,
        color: s.color,
        bg: s.backgroundColor,
        transform: s.transform,
        opacity: s.opacity,
        radius: s.borderRadius,
      };
    };
    const text = (el) => (el?.textContent || "").replace(/\s+/g, " ").trim();

    const h1 = document.querySelector("main h1") || document.querySelector("h1");
    const wordNodes = h1
      ? [...h1.querySelectorAll("span")].filter(
          (s) => s.className && /word/i.test(s.className) && !/inner/i.test(s.className),
        )
      : [];
    if (!wordNodes.length && h1) {
      // Reference word spans are split-text wrappers; fall back to leaf spans.
      wordNodes.push(
        ...[...h1.querySelectorAll("span")].filter((s) => s.children.length === 0),
      );
    }
    const hero = {
      h1: box(h1),
      words: wordNodes.map((s) => text(s)).filter(Boolean),
      wordBoxes: wordNodes
        .map((s) => ({ text: text(s), ...box(s) }))
        .filter((w) => w.text),
      directSpans: h1 ? [...h1.children].map((c) => text(c)).filter(Boolean) : [],
    };

    const nav = document.querySelector("header nav");
    const navLinks = nav
      ? [...nav.querySelectorAll("a")].filter((a) => {
          const r = a.getBoundingClientRect();
          const nr = nav.getBoundingClientRect();
          return r.top >= nr.top - 1 && r.bottom <= nr.bottom + 1;
        })
      : [];
    const navInfo = {
      header: box(document.querySelector("header")),
      nav: box(nav),
      links: navLinks.map((a) => ({
        label: text(a),
        href: a.getAttribute("href"),
        current: a.getAttribute("aria-current"),
        box: box(a),
      })),
    };

    // Categories: anchors pointing at /work or /work/category/* outside the header.
    const catLinks = [
      ...document.querySelectorAll(
        'a[href="/work"], a[href^="/work?"], a[href^="/work/category/"]',
      ),
    ].filter((a) => !a.closest("header"));
    const catRects = catLinks.map(abs);
    const catUnion = catRects.length
      ? {
          x: Math.min(...catRects.map((r) => r.x)),
          y: Math.min(...catRects.map((r) => r.y)),
          w: Math.max(...catRects.map((r) => r.x + r.w)) - Math.min(...catRects.map((r) => r.x)),
          h: Math.max(...catRects.map((r) => r.y + r.h)) - Math.min(...catRects.map((r) => r.y)),
        }
      : null;
    const categories = {
      container: catUnion,
      links: catLinks.map((a, i) => ({
        label: text(a),
        href: a.getAttribute("href"),
        current: a.getAttribute("aria-current"),
        cls: a.className,
        box: { ...catRects[i], font: cs(a).fontSize, pad: cs(a).padding, radius: cs(a).borderRadius },
      })),
    };

    // Cards: anchors under /work/<slug>, not category pages.
    const cards = [...document.querySelectorAll('a[href^="/work/"]')].filter((a) => {
      const slug = (a.getAttribute("href") || "").split("/work/")[1] || "";
      return slug && !slug.startsWith("category") && !slug.includes("?");
    });
    let gridEl = cards[0]?.parentElement || null;
    for (; gridEl; gridEl = gridEl.parentElement) {
      const cls = typeof gridEl.className === "string" ? gridEl.className : "";
      if (/work-grid(?!__)/.test(cls)) break;
    }
    if (!gridEl) {
      for (let el = cards[0]?.parentElement; el; el = el.parentElement) {
        if (getComputedStyle(el).display === "grid" && cards.every((c) => el.contains(c))) {
          gridEl = el;
          break;
        }
      }
    }
    const gridCards = cards.map((a) => {
      const img = a.querySelector("img");
      const title = a.querySelector("h3") || a.querySelector('[class*="title"]');
      const shape = /landscape/.test(a.className)
        ? "landscape"
        : /portrait/.test(a.className)
          ? "portrait"
          : null;
      const r = abs(a);
      return {
        slug: (a.getAttribute("href") || "").split("/work/")[1],
        shape,
        video: !!a.querySelector("video"),
        img: img?.getAttribute("src") || null,
        natural: img ? { w: img.naturalWidth, h: img.naturalHeight } : null,
        title: text(title),
        titleBox: box(title),
        box: r,
        ratio: r.w ? +(r.h / r.w).toFixed(4) : null,
      };
    });
    const grid = {
      container: box(gridEl),
      cols: gridEl ? cs(gridEl).gridTemplateColumns : null,
      gap: gridEl ? cs(gridEl).gap : null,
      rowGap: gridEl ? cs(gridEl).rowGap : null,
      cards: gridCards,
    };

    const heroBox = hero.h1;
    const catBox = categories.container;
    const gridBox = grid.container;
    const footerEl = document.querySelector("footer");
    const cta =
      footerEl?.querySelector(".cta, [class*='heading-button']") ||
      footerEl?.querySelector("button");
    const locs =
      footerEl?.querySelector("[class*='footer-columns'], .locations") ||
      [...(footerEl?.querySelectorAll("div") || [])].find((d) =>
        /we work globally/i.test(d.textContent || ""),
      );
    const footBar =
      footerEl?.querySelector("[class*='footBar'], [class*='footer-bottom']") ||
      footerEl?.lastElementChild;
    const footer = {
      root: box(footerEl),
      cta: box(cta || footerEl?.querySelector("a")),
      locations: box(locs),
      footBar: box(footBar),
    };

    const spacing = {
      heroToCategories:
        heroBox && catBox ? +(catBox.y - (heroBox.y + heroBox.h)).toFixed(2) : null,
      categoriesToGrid:
        catBox && gridBox ? +(gridBox.y - (catBox.y + catBox.h)).toFixed(2) : null,
      gridToFooter:
        gridBox && footer.root
          ? +(footer.root.y - (gridBox.y + gridBox.h)).toFixed(2)
          : null,
    };

    return {
      hero,
      nav: navInfo,
      categories,
      grid,
      spacing,
      footer,
      meta: {
        title: document.title,
        bodyBg: cs(document.body).backgroundColor,
        bodyFont: cs(document.body).fontSize,
        pageHeight: document.documentElement.scrollHeight,
      },
    };
  });

  // Hover probe on the first landscape and first portrait card.
  const hover = {};
  for (const [shape, slug] of [
    ["landscape", "exposing-surveillance"],
    ["portrait", "national-breast-cancer-foundation"],
  ]) {
    const card = page.locator(`a[href="/work/${slug}"]`).first();
    if ((await card.count()) === 0) {
      hover[shape] = null;
      continue;
    }
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    const read = () =>
      card.evaluate((a) => {
        const img = a.querySelector("img");
        const video = a.querySelector("video");
        const r = (el) => {
          if (!el) return null;
          const s = getComputedStyle(el);
          return {
            transform: s.transform,
            opacity: s.opacity,
            display: s.display,
            visibility: s.visibility,
          };
        };
        return {
          img: r(img),
          video: r(video),
          title: (a.textContent || "").trim().slice(0, 80),
        };
      });
    const before = await read();
    await card.hover();
    await page.waitForTimeout(900);
    const after = await read();
    hover[shape] = { before, after };
    await page.mouse.move(2, 2);
  }

  const overflow = await page.evaluate(() => {
    const d = document.documentElement;
    const main = document.querySelector("main");
    const oldBody = getComputedStyle(document.body).overflowX;
    const oldMain = main ? getComputedStyle(main).overflowX : null;
    document.body.style.overflowX = "visible";
    if (main) main.style.overflowX = "visible";
    const scrollWidthReal = d.scrollWidth;
    const clientWidth = d.clientWidth;
    const maxRight = Math.max(
      0,
      ...[...document.querySelectorAll("body *")].map((e) => e.getBoundingClientRect().right + scrollX),
    );
    document.body.style.overflowX = oldBody;
    if (main && oldMain) main.style.overflowX = oldMain;
    return {
      scrollWidthReal,
      clientWidth,
      maxRight: +maxRight.toFixed(2),
      innerWidth,
    };
  });

  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(300);
  const shot = join(out, `shot-${target}-${width}-0.png`);
  await page.screenshot({ path: shot, fullPage: true });
  await page.close();

  all.push({
    width,
    height,
    contentWidth: overflow.clientWidth,
    scrollWidth: overflow.scrollWidthReal,
    scrollbar: overflow.innerWidth - overflow.clientWidth,
    metrics,
    hover,
    overflow,
    consoleErrors,
    shot,
  });
  console.log(`${target} ${width}: ${metrics.grid.cards.length} cards, height ${metrics.meta.pageHeight}, errors ${consoleErrors.length}`);
}

await browser.close();
const payload = {
  target,
  base,
  capturedAt: new Date().toISOString(),
  viewports: all,
};
writeFileSync(join(out, `measure-${target}-1521.json`), JSON.stringify(all[0], null, 2));
writeFileSync(join(out, `measure-${target}-1440.json`), JSON.stringify(all[1], null, 2));
writeFileSync(join(out, `measure-${target}-390.json`), JSON.stringify(all[2], null, 2));
writeFileSync(join(out, `all-${target}.json`), JSON.stringify(payload, null, 2));
console.log("wrote", out);
