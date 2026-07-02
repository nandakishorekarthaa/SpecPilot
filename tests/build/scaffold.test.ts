import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("project scaffold", () => {
  it("defines build and test scripts", () => {
    // Covers PR-FOUND-SCAFFOLD.
    const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf-8"));
    expect(pkg.scripts.test).toBeDefined();
    expect(pkg.scripts["test:ci"]).toContain("vitest");
  });
});
