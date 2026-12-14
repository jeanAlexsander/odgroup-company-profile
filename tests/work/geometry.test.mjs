import { test } from "node:test";
import assert from "node:assert/strict";
import { aspect } from "../../app/work/shapes.ts";
test("card shapes match the two reference rasters", () => {
  assert.ok(Math.abs(aspect("landscape") - 1452 / 890) < 1e-9);
  assert.ok(Math.abs(aspect("portrait") - 710 / 890) < 1e-9);
});

