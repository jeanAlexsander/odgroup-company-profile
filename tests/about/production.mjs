// Verify the static Home and About pages without starting a server.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const home = readFileSync(".next/server/app/index.html", "utf8").split("</main>")[0];
assert.match(home, /Digital experiences.*built with care/);
assert.ok(home.includes('src="/home/showcase.webp"'));
assert.ok(existsSync("public/home/showcase.webp"));
assert.equal(home.match(/class="home-project"/g)?.length, 3);
assert.ok(home.includes('href="/about"'));
assert.ok(home.includes('href="/work"'));
console.log("Home OK · local showcase, three projects, About and Work links");

const about = readFileSync(".next/server/app/about.html", "utf8").split("</main>")[0];
const sources = new Set(about.match(/\/study\/[\w.-]+\.(webp|png)/g));
assert.equal(sources.size, 37);
for (const src of sources) assert.ok(existsSync("public" + src), src);
assert.equal(about.match(/<figure[\s>]/g)?.length, 20);
assert.equal(about.match(/class="line"/g)?.length, 4);
assert.ok(about.includes("mask-image:url(/study/foreground.png)"));
assert.ok(about.includes('href="/work"'));
console.log("About OK · 37 local assets, 20 people, four title lines and foreground mask");
