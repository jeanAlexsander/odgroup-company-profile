import { test } from "node:test";
import assert from "node:assert/strict";
import { motionSettings as m, parallax, wrap } from "../../app/about/kinetics.ts";
import {
  hero,
  foreground,
  group,
  back,
  front,
  strip,
  people,
} from "../../app/about/media.ts";
import { statSync } from "node:fs";
test("desktop y440: headline, photo and first paragraph", () => {
  assert.equal(parallax(440, m.photo), 176);
  assert.ok(Math.abs(355.55 - 440 + parallax(440, m.headline) + 40.45) < 0.001);
  assert.equal(parallax(440, m.introduction), 88);
  assert.equal(parallax(-20, m.photo), 0);
});
test("carousel cycles from either end", () => {
  assert.equal(wrap(-1, 3), 2);
  assert.equal(wrap(3, 3), 0);
});
test("all 37 media files have content", () => {
  const list = [
    hero,
    foreground,
    group,
    back,
    front,
    ...strip,
    ...people.map((item) => item.src),
  ];
  assert.equal(new Set(list).size, 37);
  for (const src of list) assert.ok(statSync("public" + src).size > 2000, src);
});
