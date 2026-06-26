import { readFile } from "node:fs/promises";

import { describe, expect, test } from "vitest";

describe("package manifest compatibility", () => {
  test("exposes the extension for both vanilla Pi and OMP loaders", async () => {
    const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

    expect(manifest.pi?.extensions).toEqual(["./extensions/index.ts"]);
    expect(manifest.omp?.extensions).toEqual(manifest.pi.extensions);
  });
});
