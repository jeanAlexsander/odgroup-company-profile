// End-to-end audit of the local study. Start `npm run start` on 3107 first.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.env.AUDIT_BASE || "http://127.0.0.1:3107/work";
const out = "measurements/work/audit";
mkdirSync(out, { recursive: true });
const widths = [1521, 1440, 390, 360];
const results = [];
const browser = await chromium.launch();

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 300));
  });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth,
  }));

  await page.locator(".work-grid").scrollIntoViewIfNeeded();
  const gridTop = await page.evaluate(() => scrollY);
  await page.evaluate(() =>
    scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
  );
  await page.waitForTimeout(900);
  const footerReached = await page.evaluate(
    () => Math.abs(document.documentElement.scrollHeight - innerHeight - scrollY) < 12,
  );
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(200);
  const backTop = await page.evaluate(() => scrollY === 0);

  const card = page.locator(".work-card").first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const before = await card
    .locator("img")
    .evaluate((e) => getComputedStyle(e).transform);
  await card.hover();
  await page.waitForTimeout(700);
  const after = await card
    .locator("img")
    .evaluate((e) => getComputedStyle(e).transform);
  await page.mouse.move(1, 1);

  await page.goto(base + "?category=innovation", {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(500);
  const filtered = await page.locator(".work-card").count();

  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(400);
  await page.keyboard.press("Tab");
  const focus = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return null;
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName,
      text: (el.textContent || "").trim().slice(0, 40),
      outline: s.outlineWidth,
      inViewport: r.top >= 0 && r.bottom <= innerHeight && r.width > 0,
    };
  });

  results.push({
    width,
    overflow,
    scroll: { gridTop, footerReached, backTop },
    hoverChanged: before !== after,
    filteredInnovation: filtered,
    focus,
    consoleErrors: errors,
    pass:
      overflow.scrollWidth <= width + 1 &&
      footerReached &&
      backTop &&
      before !== after &&
      filtered === 4 &&
      focus?.outline === "3px" &&
      errors.length === 0,
  });
  console.log(
    `${width}: overflow ${overflow.scrollWidth}<=${width + 1}, footer ${footerReached}, backTop ${backTop}, hover ${before !== after}, filter ${filtered}, outline ${focus?.outline}, errors ${errors.length}`,
  );
  await page.close();
}

// Reduced motion: no reveal transform, no hover movement, no Lenis transform.
const rm = await browser.newPage({
  viewport: { width: 1521, height: 900 },
  reducedMotion: "reduce",
});
const rmErrors = [];
rm.on("console", (m) => {
  if (m.type() === "error") rmErrors.push(m.text().slice(0, 300));
});
await rm.goto(base, { waitUntil: "domcontentloaded" });
await rm.waitForTimeout(700);
await rm.locator(".work-card").nth(8).scrollIntoViewIfNeeded();
await rm.waitForTimeout(400);
const rmCard = await rm.locator(".work-card").nth(8).evaluate((e) => {
  const s = getComputedStyle(e);
  return { opacity: s.opacity, transform: s.transform };
});
const rmHero = await rm.locator(".word-inner").first().evaluate((e) => {
  const s = getComputedStyle(e);
  return { opacity: s.opacity, transform: s.transform, animation: s.animationName };
});
const rmDrag = await rm
  .locator(".floor [data-drag]")
  .first()
  .getAttribute("data-drag");
const reduce = {
  card: rmCard,
  hero: rmHero,
  drag: rmDrag,
  consoleErrors: rmErrors,
  pass:
    rmCard.opacity === "1" &&
    (rmCard.transform === "none" || rmCard.transform === "matrix(1, 0, 0, 1, 0, 0)") &&
    rmHero.opacity === "1" &&
    rmHero.animation === "none" &&
    rmDrag === "false" &&
    rmErrors.length === 0,
};
console.log("reduced motion:", JSON.stringify(reduce));
await rm.close();
await browser.close();

const payload = {
  auditedAt: new Date().toISOString(),
  base,
  viewports: results,
  reducedMotion: reduce,
  pass: results.every((r) => r.pass) && reduce.pass,
};
writeFileSync(join(out, "audit.json"), JSON.stringify(payload, null, 2));
if (!payload.pass) {
  console.error("AUDIT FAILED");
  process.exit(1);
}
console.log("audit passed; wrote", join(out, "audit.json"));
