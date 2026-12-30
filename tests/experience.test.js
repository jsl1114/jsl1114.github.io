import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { EXPERIENCE } from "../src/constants/experience.js";

test("every experience logo points at a file in src/assets/companies", () => {
  for (const e of EXPERIENCE) {
    if (!e.logo) continue;
    assert.ok(
      existsSync(
        new URL(`../src/assets/companies/${e.logo}`, import.meta.url),
      ),
      `${e.company}: ${e.logo}`,
    );
  }
});
