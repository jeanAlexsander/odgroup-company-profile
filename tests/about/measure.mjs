// Measure the local study and the public reference at identical viewports.
// Usage:
//   node tests/about/measure.mjs --target local --base http://127.0.0.1:3107/about --out test-results/about/measure
//   node tests/about/measure.mjs --target reference --base https://www.humaan.com/about --out test-results/about/measure
//
// The script is intentionally read-only. Missing selectors are reported as
// null with a reason instead of being guessed.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const argv = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 ? argv[i + 1] : fallback;
};
const target = arg("target", "local");
const base = arg("base", "http://127.0.0.1:3107/about");
const outDir = arg("out", "test-results/about/measure");
const sizes = [
  [1521, 720],
  [1440, 900],
  [390, 844],
];
const scrolls = [0, 440, 1050, 1790, 440, 0];
mkdirSync(outDir, { recursive: true });

const measurePage = (target) => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: +r.x.toFixed(2),
      y: +r.y.toFixed(2),
      absY: +(r.y + scrollY).toFixed(2),
      w: +r.width.toFixed(2),
      h: +r.height.toFixed(2),
    };
  };
  const first = (sel) => document.querySelector(sel);
  const all = (sel) => [...document.querySelectorAll(sel)];
  const textEl = (sel, re) =>
    all(sel).find((e) => re.test((e.textContent || "").replace(/\s+/g, " ")));
  const closest = (el, sel) => (el ? el.closest(sel) : null);
  const pick = (sels) => {
    for (const sel of sels) {
      const el = typeof sel === "string" ? first(sel) : sel;
      if (el) return el;
    }
    return null;
  };
  const many = (sels) => {
    for (const sel of sels) {
      const els = all(sel).filter((e) => e.getBoundingClientRect().height > 0);
      if (els.length) return els;
    }
    return [];
  };

  let m;
  if (target === "reference") {
    const desktop = first('[class*="about-hero__heading--desktop"]');
    const mobile = first('h1[class*="about-hero__heading--mobile"]');
    const rows = desktop ? [...desktop.children] : [];
    const rowHidden = rows
      .map((r) => r.querySelector(".hidden"))
      .filter(Boolean);
    const mobileWords = mobile ? [...mobile.querySelectorAll(".jVsATG_word")] : [];
    const logoScreen = textEl("h2", /Since 2010/i);
    const logos = logoScreen
      ? [...document.querySelectorAll('[class*="about-logos"]')].find(
          (e) => e.querySelector('[class*="logo-grid"]') && !/__intro/.test(e.className),
        )
      : null;
    const capScreen = textEl("h2", /Our \[capabilities\]|Our capabilities/i);
    const capabilities = capScreen
      ? capScreen.parentElement?.closest('[class*="about-capabilities"]') || capScreen
      : null;
    const testimonial = first('[class*="about-testimonials"]');
    const blue = first('[class*="about-midpage-banner__hero"]');
    const team = [...document.querySelectorAll('[class*="about-team"]')].find(
      (e) => e.querySelector('[class*="team-card"]'),
    );
    m = {
      headingRows: rowHidden.map(box),
      headingWords: mobileWords.map(box),
      heading: box(desktop || mobile),
      plate: box(
        pick([
          '[class*="about-hero__image-wrapper"] picture',
          '[class*="about-hero__image-wrapper"] img',
        ]),
      ),
      cut: box(
        pick([
          '[class*="about-hero__image-wrapper"] picture[style*="mask-image"]',
          '[class*="about-hero__image-wrapper"] [style*="mask-image"]',
        ]),
      ),
      intro: box(first('[class*="about-hero__intro"]')),
      nav: box(first("header nav")),
      gallery: box(first('[class*="about-gallery"]')),
      film: box(first('[class*="gallery-wrapper"]')),
      clients: box(logos),
      clientsStatement: box(logoScreen),
      clientsCell: box(
        pick([
          '[class*="logo-grid__item"]',
          '[class*="about-logos"] li',
          '[class*="about-logos"] img',
        ]),
      ),
      capabilities: box(capabilities),
      capabilitiesStatement: box(capScreen),
      quotes: box(testimonial),
      blockquote: box(first('[class*="about-testimonials"] blockquote, blockquote')),
      blueScene: box(blue),
      blueHeading: many(['[class*="about-team-hero__heading"]']).map(box),
      profiles: box(team),
      profileCard: box(
        pick(["[class*=\"team-card\"]", '[class*="about-team"] picture']),
      ),
      footer: box(first("footer")),
      footerCta: box(
        pick([
          'footer [class*="footer__heading"]',
          'footer [class*="footer__heading-button"]',
          "footer a",
        ]),
      ),
      footerLocations: box(first('footer [class*="footer-columns"]')),
      footerBar: box(first('footer [class*="footer-bottom"]')),
    };
  } else {
    m = {
      headingRows: many(["h1 .line"]).map(box),
      headingWords: many(["h1 .line span"]).map(box),
      heading: box(first("h1")),
      plate: box(first(".plate:not(.cut)")),
      cut: box(first(".plate.cut")),
      intro: box(first(".intro .statement")),
      nav: box(first("header nav")),
      gallery: box(first(".gallery")),
      film: box(first(".film")),
      clients: box(first("#clients")),
      clientsStatement: box(first("#clients .statement")),
      clientsCell: box(first("#clients .logos > div")),
      capabilities: box(first("#expertise")),
      capabilitiesStatement: box(first("#expertise .statement")),
      quotes: box(first(".quotes")),
      blockquote: box(first("blockquote")),
      blueScene: box(first(".blueScene")),
      blueHeading: many([".blueScene h2"]).map(box),
      profiles: box(first("#people")),
      profileCard: box(first("#people figure")),
      footer: box(first("footer")),
      footerCta: box(first("footer .cta")),
      footerLocations: box(first("footer .locations")),
      footerBar: box(first("footer .footBar")),
    };
  }

  const style = (el, props) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    return Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]));
  };

  // Overflow probe: overflow-x: clip hides real overflow from scrollWidth.
  const probe = document.createElement("style");
  probe.textContent =
    "html,body,main{overflow-x:visible!important;overflow-y:visible!important}.gallery{overflow:hidden!important}";
  document.head.appendChild(probe);
  const before = document.documentElement.scrollWidth;
  let maxRight = 0;
  let minLeft = 0;
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (
      cs.position === "fixed" ||
      cs.display === "none" ||
      cs.visibility === "hidden" ||
      el.closest(".gallery")
    )
      continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    maxRight = Math.max(maxRight, r.right);
    minLeft = Math.min(minLeft, r.left);
  }
  probe.remove();

  return {
    metrics: m,
    styles: {
      heading: style(first("h1") || first('[class*="about-hero__heading--desktop"]'), [
        "font-size",
        "line-height",
        "font-weight",
        "letter-spacing",
      ]),
      nav: style(first("header nav"), [
        "font-size",
        "line-height",
        "padding",
        "border-radius",
      ]),
      gallery: style(first('[class*="about-gallery"], .gallery'), [
        "overflow-x",
        "animation-name",
        "animation-duration",
      ]),
      film: style(first(".film"), [
        "animation-name",
        "animation-duration",
        "animation-play-state",
      ]),
    },
    overflow: {
      clientWidth: document.documentElement.clientWidth,
      innerWidth,
      scrollWidthClipped: before,
      scrollWidthReal: document.documentElement.scrollWidth,
      maxRight: +maxRight.toFixed(2),
      minLeft: +minLeft.toFixed(2),
    },
    page: {
      height: document.body.scrollHeight,
      scrollY,
      fonts: document.fonts.status,
    },
  };
};

const browser = await chromium.launch();
for (const [width, height] of sizes) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    locale: "en-US",
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("load", { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page
    .evaluate(async () => {
      const decodeWithTimeout = (img) =>
        Promise.race([
          img.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 1500)),
        ]);
      await Promise.all(
        [...document.images]
          .filter((img) => {
            const r = img.getBoundingClientRect();
            return r.bottom > -200 && r.top < innerHeight + 200;
          })
          .map(decodeWithTimeout),
      );
      await Promise.race([
        Promise.all(
          document
            .getAnimations()
            .filter(
              (a) => a instanceof CSSAnimation && a.animationName === "enter",
            )
            .map((a) => a.finished.catch(() => {})),
        ),
        new Promise((resolve) => setTimeout(resolve, 2000)),
      ]);
    })
    .catch(() => {});
  await page.waitForTimeout(target === "reference" ? 2500 : 1200);

  const states = [];
  for (const scroll of scrolls) {
    await page.evaluate((y) => {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    }, scroll);
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    // Wait until scroll position and the hero plate are stable twice in a row.
    let prev = "";
    for (let i = 0; i < 30; i++) {
      const sample = await page.evaluate(() => {
        const el = document.querySelector(
          '.plate, [class*="about-hero__image-wrapper"] picture',
        );
        const r = el ? el.getBoundingClientRect() : { x: 0, y: 0 };
        return [scrollY.toFixed(1), r.x.toFixed(1), r.y.toFixed(1)].join(",");
      });
      if (sample === prev) break;
      prev = sample;
      await page.waitForTimeout(100);
    }
    const data = await page.evaluate(measurePage, target);
    await page.screenshot({
      path: join(outDir, `shot-${target}-${width}-${scroll}.png`),
      fullPage: false,
    });
    states.push({ scroll, ...data });
  }

  const result = {
    target,
    base,
    capturedAt: new Date().toISOString(),
    viewport: { width, height },
    consoleErrors,
    states,
  };
  writeFileSync(
    join(outDir, `measure-${target}-${width}.json`),
    JSON.stringify(result, null, 2),
  );
  const first = states[0];
  console.log(
    `${target} ${width}x${height}: cw=${first.overflow.clientWidth} h=${first.page.height} ` +
      `headingY=${first.metrics.headingRows[0]?.y ?? first.metrics.headingWords[0]?.y ?? "null"} ` +
      `plateY=${first.metrics.plate?.y ?? "null"} realOverflow=${first.overflow.scrollWidthReal} ` +
      `errors=${consoleErrors.length}`,
  );
  await context.close();
}
await browser.close();
