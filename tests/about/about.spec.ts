import { expect, test } from "@playwright/test";
for (const [width, height] of [
  [1521, 720],
  [1440, 900],
  [390, 844],
  [360, 800],
]) {
  test("Layout and navigation at " + width, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.goto("/about");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("html")).toHaveClass(/lenis/);
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    const line = page.locator("h1 .line span").first();
    const plate = page.locator(".plate").first();
    await expect(page.locator("h1 .line")).toHaveCount(4);
    await page.evaluate(async () => {
      await Promise.all(
        [...document.querySelectorAll<HTMLImageElement>(".plate img")].map(
          (i) => i.decode(),
        ),
      );
      await Promise.all(
        document
          .getAnimations()
          .filter(
            (a) => a instanceof CSSAnimation && a.animationName === "enter",
          )
          .map((a) => a.finished),
      );
    });
    await expect
      .poll(async () =>
        Math.abs(
          (await line.boundingBox())!.y -
            width * (width > 760 ? 0.23148 : 0.23077),
        ),
      )
      .toBeLessThan(3);
    const plateBox = (await plate.boundingBox())!;
    expect(
      Math.abs(
        plateBox.y - (width > 760 ? height * 0.3 : width * 0.46295),
      ),
    ).toBeLessThan(2.5);
    const cutBox = (await page.locator(".cut").boundingBox())!;
    expect(Math.abs(cutBox.x - plateBox.x)).toBeLessThan(1);
    expect(Math.abs(cutBox.y - plateBox.y)).toBeLessThan(1);
    expect(Math.abs(cutBox.width - plateBox.width)).toBeLessThan(1);
    expect(Math.abs(cutBox.height - plateBox.height)).toBeLessThan(1);
    const fontSize = parseFloat(
      await page
        .locator("h1")
        .evaluate((el) => getComputedStyle(el).fontSize),
    );
    expect(
      Math.abs(fontSize - width * (width > 760 ? 0.1455 : 0.14565)),
    ).toBeLessThan(0.6);
    const logoGrids = page.locator(".logos");
    await expect(logoGrids).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      const info = await logoGrids.nth(i).evaluate((el) => {
        const cells = [...el.children].map((c) => c.getBoundingClientRect());
        const top = Math.min(...cells.map((r) => r.top));
        return {
          width: cells[0].width,
          height: cells[0].height,
          columns: new Set(
            cells
              .filter((r) => Math.abs(r.top - top) < 1)
              .map((r) => Math.round(r.left)),
          ).size,
        };
      });
      expect(Math.abs(info.width - info.height)).toBeLessThan(2);
      expect(info.columns).toBe(width > 760 ? 5 : 3);
    }
    const caps = await page.locator(".capabilities .lists").evaluate((el) => {
      const box = el.getBoundingClientRect();
      const cols = [...el.children].map((c) => c.getBoundingClientRect());
      const top = Math.min(...cols.map((c) => c.top));
      return {
        x: box.x,
        width: box.width,
        columns: new Set(
          cols
            .filter((c) => Math.abs(c.top - top) < 1)
            .map((c) => Math.round(c.left)),
        ).size,
      };
    });
    const clientsLogos = await page
      .locator("#clients .logos")
      .evaluate((el) => el.getBoundingClientRect());
    expect(Math.abs(caps.x - clientsLogos.x)).toBeLessThan(2);
    expect(caps.width / clientsLogos.width).toBeCloseTo(
      width > 760 ? 0.7785 : 1,
      2,
    );
    expect(caps.columns).toBe(width > 760 ? 3 : 1);
    const listPitch = await page
      .locator(".capabilities .lists li")
      .evaluateAll((els) => {
        const a = els[0].getBoundingClientRect();
        const b = els[1].getBoundingClientRect();
        const style = getComputedStyle(els[0]);
        return {
          pitch: b.top - a.top,
          ratio:
            parseFloat(style.lineHeight) / parseFloat(style.fontSize),
        };
      });
    expect(listPitch.ratio).toBeCloseTo(1.15, 2);
    expect(
      Math.abs(listPitch.pitch - (width > 760 ? width * 0.0258 : 35.08)),
    ).toBeLessThan(2);
    const box = (await nav.boundingBox())!;
    expect(
      Math.abs(width > 760 ? box.y - 20 : height - box.y - box.height - 30),
    ).toBeLessThan(2);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    const realOverflow = await page.evaluate(() => {
      const style = document.createElement("style");
      style.textContent =
        "html,body,main{overflow-x:visible!important;overflow-y:visible!important}.gallery{overflow:hidden!important}";
      document.head.appendChild(style);
      const scrollWidth = document.documentElement.scrollWidth;
      let maxRight = 0;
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
        if (r.width && r.height) maxRight = Math.max(maxRight, r.right);
      }
      style.remove();
      return { scrollWidth, maxRight, innerWidth };
    });
    expect(realOverflow.scrollWidth).toBeLessThanOrEqual(
      realOverflow.innerWidth + 1,
    );
    expect(realOverflow.maxRight).toBeLessThanOrEqual(
      realOverflow.innerWidth + 1,
    );
    const navControls = await nav
      .locator(":scope > :is(a, button)")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect()));
    expect(navControls).toHaveLength(6);
    for (const control of navControls) {
      expect(control.left).toBeGreaterThanOrEqual(box.x - 0.5);
      expect(control.right).toBeLessThanOrEqual(box.x + box.width + 0.5);
    }
    const last = (await page.locator("h1 .line span").last().boundingBox())!;
    expect(last.x + last.width).toBeLessThanOrEqual(width);
    await page.screenshot({ path: info.outputPath("initial.png") });
    if (width > 760) {
      const start = (await plate.boundingBox())!.y;
      const before = (await line.boundingBox())!.y;
      for (const y of [440, 1050, 1790, 440, 0]) {
        await page.evaluate((y) => window.scrollTo(0, y), y);
        await expect
          .poll(async () =>
            Math.abs((await plate.boundingBox())!.y - start + y * 0.6),
          )
          .toBeLessThan(2);
        await expect
          .poll(async () =>
            Math.abs((await line.boundingBox())!.y - before + y * 0.9),
          )
          .toBeLessThan(2);
        expect(
          Math.abs(
            (await page.locator(".cut").boundingBox())!.y -
              (await plate.boundingBox())!.y,
          ),
        ).toBeLessThan(1);
        await page.screenshot({
          path: info.outputPath("position-" + y + ".png"),
        });
      }
    }
    const scene = page.locator(".blueScene");
    const sceneHeight = (await scene.boundingBox())!.height;
    const layers = await scene.locator(":scope > *").evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, width: r.width };
      }),
    );
    for (const layer of layers.slice(1)) {
      expect(Math.abs(layer.x - layers[0].x)).toBeLessThan(1);
      expect(Math.abs(layer.width - layers[0].width)).toBeLessThan(1);
    }
    const heading = await scene.locator("h2").evaluateAll((els) =>
      els.map((el) => {
        const style = getComputedStyle(el);
        return {
          top: parseFloat(style.top),
          ratio:
            parseFloat(style.lineHeight) / parseFloat(style.fontSize),
        };
      }),
    );
    expect(heading[0].top / sceneHeight).toBeCloseTo(0.23, 2);
    expect(heading[1].top / sceneHeight).toBeCloseTo(0.34, 2);
    expect(heading[0].ratio).toBeCloseTo(1, 2);
    const expertise = nav.getByRole("button", { name: "Expertise" });
    const services = nav.locator("#services-menu");
    await expect(services).toHaveJSProperty("inert", true);
    await expertise.click();
    await expect(expertise).toHaveAttribute("aria-expanded", "true");
    await expect(services).toHaveJSProperty("inert", false);
    await expect(services.getByRole("link", { name: "Websites" })).toBeInViewport();
    await page.keyboard.press("Escape");
    await expect(expertise).toHaveAttribute("aria-expanded", "false");
    await expect(expertise).toBeFocused();
    await expect(page.locator("figure")).toHaveCount(20);
    expect(errors).toEqual([]);
  });
}
test("hero matches README coordinates at 1536x720", async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 720 });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    await Promise.all(
      [...document.querySelectorAll<HTMLImageElement>(".plate img")].map((i) =>
        i.decode(),
      ),
    );
    await Promise.all(
      document
        .getAnimations()
        .filter(
          (a) => a instanceof CSSAnimation && a.animationName === "enter",
        )
        .map((a) => a.finished),
    );
  });
  const line = (await page.locator("h1 .line span").first().boundingBox())!;
  const plate = (await page.locator(".plate").first().boundingBox())!;
  const nav = (await page.getByRole("navigation").boundingBox())!;
  expect(Math.abs(line.y - 355.55)).toBeLessThan(2.5);
  expect(Math.abs(line.x - 40.63)).toBeLessThan(2.5);
  expect(Math.abs(plate.y - 216)).toBeLessThan(2.5);
  expect(Math.abs(nav.y - 20)).toBeLessThan(2);
  expect(Math.abs(nav.height - 45)).toBeLessThan(2);
});

test("gallery pause and play keeps one clock", async ({ page }) => {
  await page.goto("/about");
  const film = page.locator(".film");
  await expect(film).toHaveCSS("animation-name", "slide");
  const pause = page.getByRole("button", { name: "Pause gallery" });
  await pause.focus();
  await pause.press("Enter");
  await expect(film).toHaveCSS("animation-play-state", "paused");
  const play = page.getByRole("button", { name: "Play gallery" });
  await play.press("Enter");
  await expect(film).toHaveCSS("animation-play-state", "running");
});

test("testimonial layout stays stable", async ({ page }) => {
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  const quote = page.locator("blockquote");
  const section = page.locator(".quotes");
  const q0 = (await quote.boundingBox())!;
  const s0 = (await section.boundingBox())!;
  expect(Math.abs(s0.width - 1116.57)).toBeLessThan(3);
  expect(Math.abs(q0.width - 1036.09)).toBeLessThan(3);
  expect(Math.abs(q0.height - 362.11)).toBeLessThan(3);
  const next = page.getByRole("button", { name: "Next testimonial" });
  const prev = page.getByRole("button", { name: "Previous testimonial" });
  const b = (await next.boundingBox())!;
  expect(Math.abs(b.width - 54)).toBeLessThan(2);
  expect(Math.abs(b.height - 56)).toBeLessThan(2);
  await next.click();
  await expect(quote).toContainText("catalogue");
  const q1 = (await quote.boundingBox())!;
  expect(Math.abs(q1.height - q0.height)).toBeLessThan(2);
  await prev.click();
  await expect(quote).toContainText("prototype");
  const q2 = (await quote.boundingBox())!;
  expect(Math.abs(q2.height - q0.height)).toBeLessThan(2);
});

test("profile columns alternate and keep card geometry", async ({ page }) => {
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  const cols = page.locator(".profiles > .col");
  await expect(cols).toHaveCount(4);
  const geometry = await cols.evaluateAll((els) =>
    els.map((el) => {
      const r = el.getBoundingClientRect();
      const cards = [...el.children].map((c) => c.getBoundingClientRect());
      return {
        x: r.x,
        width: r.width,
        cards: cards.length,
        cardWidth: cards[0].width,
        cardHeight: cards[0].height,
      };
    }),
  );
  for (const col of geometry) {
    expect(col.cards).toBe(5);
    expect(Math.abs(col.width - 1521 * 0.22685)).toBeLessThan(3);
    expect(
      Math.abs(col.cardHeight / col.cardWidth - 560 / 456),
    ).toBeLessThan(0.01);
  }
  const gap = geometry[1].x - geometry[0].x - geometry[0].width;
  expect(Math.abs(gap - 1521 * 0.01323)).toBeLessThan(2);
  const top = await page
    .locator(".profiles")
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  const read = async (y: number) => {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(350);
    return cols.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el).transform),
    );
  };
  const samples = [
    await read(top - 600),
    await read(top),
    await read(top + 400),
  ];
  for (const sample of samples) {
    expect(sample[0]).toBe(sample[2]);
    expect(sample[1]).toBe(sample[3]);
    expect(new Set(sample).size).toBe(2);
  }
  expect(new Set(samples.flat()).size).toBeGreaterThan(2);
  expect(new Set(samples.map((sample) => sample[0])).size).toBeGreaterThan(1);
});

test("desktop footer uses the shared type and spacing", async ({ page }) => {
  await page.setViewportSize({ width: 1521, height: 720 });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  const ctaFont = await page
    .locator(".cta")
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(Math.abs(ctaFont - 1521 * 0.0463)).toBeLessThan(1);
  const loc = await page.locator(".locations").evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      font: parseFloat(style.fontSize),
      gap: parseFloat(style.columnGap),
      columns: style.gridTemplateColumns.split(" ").length,
      marginBottom: parseFloat(style.marginBottom),
    };
  });
  expect(Math.abs(loc.font - 1521 * 0.01124)).toBeLessThan(0.5);
  expect(loc.columns).toBe(3);
  expect(loc.gap).toBe(20);
  expect(Math.abs(loc.marginBottom - 1521 * 0.06)).toBeLessThan(1);
  await expect(page.locator(".footBar")).toHaveCSS(
    "border-top-color",
    "rgb(130, 215, 255)",
  );
});

test("mobile profiles and footer keep their layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  await page.evaluate(() => document.fonts.ready);
  const cards = await page
    .locator(".profiles figure")
    .evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      }),
    );
  expect(cards.length).toBe(20);
  expect(new Set(cards.map((card) => Math.round(card.x))).size).toBe(1);
  expect(Math.abs(cards[0].width - (390 - 2 * 19.5))).toBeLessThan(1.5);
  const rows = [...cards].sort((a, b) => a.y - b.y);
  for (let i = 1; i < rows.length; i++) {
    expect(
      Math.abs(rows[i].y - rows[i - 1].y - rows[i - 1].height - 20),
    ).toBeLessThan(1.5);
  }
  const caption = await page
    .locator(".profiles figcaption")
    .first()
    .evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        font: parseFloat(style.fontSize),
        gap:
          el.parentElement!.getBoundingClientRect().bottom -
          el.getBoundingClientRect().bottom,
      };
    });
  expect(caption.font).toBe(12);
  expect(caption.gap).toBeGreaterThan(4);
  expect(caption.gap).toBeLessThan(14);
  const ctaFont = await page
    .locator(".cta")
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(ctaFont).toBe(40);
  const locations = await page.locator(".locations").evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      display: style.display,
      columns: style.gridTemplateColumns.split(" ").length,
      font: parseFloat(style.fontSize),
      columnGap: parseFloat(style.columnGap),
      rowGap: parseFloat(style.rowGap),
    };
  });
  expect(locations.display).toBe("grid");
  expect(locations.columns).toBe(2);
  expect(locations.font).toBe(16);
  expect(locations.columnGap).toBe(20);
  expect(locations.rowGap).toBe(30);
  const footerHeight = await page
    .locator("footer")
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(footerHeight).toBeGreaterThanOrEqual(843);
});

test("Reduced motion and controls", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await page.getByRole("button", { name: "Next testimonial" }).click();
  await expect(page.getByRole("blockquote")).toContainText("catalogue");
  await page.getByRole("button", { name: "Previous testimonial" }).click();
  await expect(page.getByRole("blockquote")).toContainText("prototype");
  await expect(page.locator("html")).not.toHaveClass(/lenis/);
  await expect(page.locator(".film")).toHaveCSS("animation-name", "none");
});
