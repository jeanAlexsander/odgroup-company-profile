// Build tests/work-targets.json from the captured reference measurements.
// Usage: node tests/work/make-targets.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const widths = [1521, 1440, 390];
const read = (w) =>
  JSON.parse(readFileSync(`measurements/work/reference/measure-reference-${w}.json`, "utf8"));

const px = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
};

const target = {};
const rows = [];
for (const width of widths) {
  const d = read(width);
  const m = d.metrics;
  const h = m.hero.h1;
  const n = m.nav.nav;
  const c = m.categories.container;
  const g = m.grid.container;
  target[String(width)] = {
    viewport: { width, height: d.height, contentWidth: d.contentWidth },
    hero: {
      h1: {
        x: h.x,
        y: h.y,
        width: h.w,
        height: h.h,
        fontSize: px(h.font),
        lineHeight: px(h.lh),
        letterSpacing: h.ls,
        color: h.color,
      },
      words: m.hero.wordBoxes.map((w) => ({
        text: w.text,
        x: w.x,
        y: w.y,
        width: w.w,
        height: w.h,
      })),
    },
    nav: {
      header: m.nav.header,
      nav: n,
      links: m.nav.links.map((l) => ({
        label: l.label,
        href: l.href,
        current: l.current,
        x: l.box.x,
        y: l.box.y,
        width: l.box.w,
        height: l.box.h,
      })),
    },
    categories: {
      container: c,
      links: m.categories.links.map((l) => ({
        label: l.label,
        href: l.href,
        current: l.current,
        className: l.cls,
        x: l.box.x,
        y: l.box.y,
        width: l.box.w,
        height: l.box.h,
        fontSize: px(l.box.font),
        padding: l.box.pad,
        radius: l.box.radius,
      })),
    },
    grid: {
      x: g.x,
      y: g.y,
      width: g.w,
      height: g.h,
      padding: g.pad,
      margin: g.margin,
      gap: px(g.gap),
      rowGap: px(g.rowGap),
      columns: m.grid.cols,
      cards: m.grid.cards.map((card) => ({
        slug: card.slug,
        shape: card.shape,
        video: card.video,
        title: card.title,
        x: card.box.x,
        y: card.box.y,
        width: card.box.w,
        height: card.box.h,
        aspect: card.ratio,
        image: card.img,
        natural: card.natural,
        titleBox: card.titleBox,
      })),
    },
    spacing: m.spacing,
    footer: m.footer,
    overflow: d.overflow,
    consoleErrors: d.consoleErrors,
  };
  rows.push({ width, contentWidth: d.contentWidth, page: m.meta.pageHeight, ...m.spacing, gridGap: g.gap });
}

writeFileSync("tests/work/work-targets.json", JSON.stringify(target, null, 2));

mkdirSync("measurements/work", { recursive: true });
const lines = [
  "# Target referensi /work",
  "",
  `Capture: ${JSON.parse(readFileSync("measurements/work/reference/all-reference.json", "utf8")).capturedAt}`,
  "URL: https://www.humaan.com/work",
  "",
  "| Viewport | clientWidth | Tinggi halaman | Hero→kategori | Kategori→grid | Grid→footer | Grid gap |",
  "| --- | --- | --- | --- | --- | --- | --- |",
  ...rows.map(
    (r) =>
      `| ${r.width} | ${r.contentWidth} | ${r.page} | ${r.heroToCategories} | ${r.categoriesToGrid} | ${r.gridToFooter} | ${r.gridGap} |`,
  ),
  "",
  "Nilai mentah ada di `measurements/work/reference/`. Warna referensi: latar halaman `rgb(243, 243, 233)`,",
  "teks `rgb(15, 29, 7)`, footer putih. Font referensi Neue Montreal; lab memakai Inter Variable.",
  "",
];
writeFileSync("measurements/work/targets.md", lines.join("\n"));
console.log("wrote tests/work/work-targets.json and measurements/work/targets.md");
