// Verify the static Home and About pages without starting a server.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const home = readFileSync(".next/server/app/index.html", "utf8").split("</main>")[0];
const headline = home.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
const headlineLines = [...headline.matchAll(/<span class="visually-hidden">([^<]+)<\/span>/g)]
  .map(([, line]) => line);
assert.deepEqual(headlineLines, ["Extraordinary", "Digital Experiences"]);
assert.ok(home.includes('src="/home/showcase.webp"'));
assert.ok(existsSync("public/home/showcase.webp"));
const featured = [...home.matchAll(/href="(\/work\/[\w-]+)"/g)].map(([, href]) => href);
assert.equal(featured.length, 4);
assert.equal(new Set(featured).size, 4);
assert.ok(home.includes('href="/about"'));
assert.ok(home.includes('href="/work"'));
console.log("Home OK · headline, local showcase, four featured projects, About and Work links");

const about = readFileSync(".next/server/app/about.html", "utf8").split("</main>")[0];
const sources = new Set(about.match(/\/study\/[\w.-]+\.(webp|png)/g));
assert.equal(sources.size, 37);
for (const src of sources) assert.ok(existsSync("public" + src), src);
assert.equal(about.match(/<figure[\s>]/g)?.length, 20);
assert.equal(about.match(/class="line"/g)?.length, 4);
assert.ok(about.includes("mask-image:url(/study/foreground.png)"));
assert.ok(about.includes('href="/work"'));
console.log("About OK · 37 local assets, 20 people, four title lines and foreground mask");
