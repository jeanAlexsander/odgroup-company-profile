// Static production checks for the built /work study.
// Run after `npm run build`: node tests/work/production.mjs
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const htmlPath = join(root, ".next", "server", "app", "work.html");
const failures = [];
const lines = [];

const check = (ok, label, detail = "") => {
  lines.push(`${ok ? "PASS" : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures.push(label);
};

if (!existsSync(htmlPath)) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}
const html = readFileSync(htmlPath, "utf8");

const cardLinks = [...html.matchAll(/href="(\/work\/[a-z0-9-]+)"/g)].map(
  (m) => m[1],
);
check(cardLinks.length === 16, "16 project cards in prerendered HTML", `${cardLinks.length} links`);
check(new Set(cardLinks).size === 16, "card links are unique", `${new Set(cardLinks).size} unique`);
check((html.match(/class="categories"/g) || []).length === 1, "one category bar");
check((html.match(/aria-label="Work categories"/g) || []).length === 1, "category landmark labelled");
check(!/href="\/work\/category\//.test(html), "no category routes are linked");
check(html.includes("Let&#x27;s make") || html.includes("Let's make"), "footer CTA present");
check(html.includes("We work globally"), "footer locations present");
check(html.includes("Local motion study"), "study disclosure in foot bar");
check(html.includes('href="/about"'), "primary navigation links to About");
check(!/ik\.imagekit\.io/.test(html), "no remote ImageKit requests in HTML");
check(!/googletagmanager|google-analytics|gtag\(|fbq\(/i.test(html), "no tracker snippets");

const posterDir = join(root, "public", "work");
const posters = existsSync(posterDir)
  ? readdirSync(posterDir).filter((f) => f.endsWith(".webp"))
  : [];
check(posters.length === 16, "16 local posters", `${posters.length} files`);
for (const href of cardLinks) {
  const slug = href.split("/work/")[1];
  check(existsSync(join(posterDir, `${slug}.webp`)), `poster exists: ${slug}`);
}
const sources = existsSync(join(root, "studies", "work", "SOURCES.txt"))
  ? readFileSync(join(root, "studies", "work", "SOURCES.txt"), "utf8")
  : "";
check(
  (sources.match(/https:\/\/ik\.imagekit\.io\/\S+/g) || []).length === 16,
  "SOURCES.txt lists 16 origin URLs",
);

const stubDir = join(root, ".next", "server", "app", "work");
const stubs = existsSync(stubDir)
  ? readdirSync(stubDir).filter((f) => f.endsWith(".html"))
  : [];
check(stubs.length === 16, "16 prerendered case-study stubs", `${stubs.length} pages`);
check(existsSync(join(root, ".next", "server", "app", "about.html")), "About and Work share the same build");

console.log(lines.join("\n"));
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log(`\n${lines.length} checks passed`);
