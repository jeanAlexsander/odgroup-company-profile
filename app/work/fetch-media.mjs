// Download the 16 reference posters once. This is a study build: no remote
// media is requested at runtime, and the origin URLs live in studies/work/SOURCES.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reference = JSON.parse(
  readFileSync("measurements/work/reference/measure-reference-1521.json", "utf8"),
);
const cards = reference.metrics.grid.cards;
const outDir = join("public", "work");
mkdirSync(outDir, { recursive: true });

const tr = {
  landscape: "w-1452,h-890,f-webp,q-80",
  portrait: "w-932,h-1402,f-webp,q-80",
};

const sources = [
  "# Poster sources — public Humaan /work page, captured 2026-12-14.",
  "# Independent study; not affiliated with Humaan. Media used only for local comparison.",
  "",
];

for (const card of cards) {
  if (!card.img) throw new Error("missing image for " + card.slug);
  const base = card.img.split("?")[0];
  const url = `${base}?tr=${tr[card.shape]}`;
  const res = await fetch(url, { headers: { accept: "image/webp,image/*" } });
  if (!res.ok) throw new Error(`${card.slug}: HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  const webp =
    bytes.subarray(0, 4).toString() === "RIFF" &&
    bytes.subarray(8, 12).toString() === "WEBP";
  if (!webp || bytes.length < 3_000) {
    throw new Error(`${card.slug}: not a usable webp (${bytes.length} bytes)`);
  }
  const file = join(outDir, `${card.slug}.webp`);
  writeFileSync(file, bytes);
  sources.push(`${card.slug}\t${card.shape}\t${url}`);
  console.log(`${card.slug}: ${(bytes.length / 1024).toFixed(0)} KB`);
  await new Promise((r) => setTimeout(r, 150));
}

writeFileSync("studies/work/SOURCES.txt", sources.join("\n") + "\n");
console.log(`wrote ${cards.length} posters to ${outDir}`);
