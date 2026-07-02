import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../server/src/http/app";
import { PRD_SECTIONS } from "../../server/src/core/prdGen";
import { TRS_SECTIONS } from "../../server/src/core/trsGen";
import { UX_SEGMENTS } from "../../server/src/core/uxGen";

const app = createApp();

describe("acceptance flow", () => {
  it("generates only selected types across the full stack", async () => {
    // Covers AT-GEN-SELECTED (PR-E2E-ACCEPTANCE).
    const res = await request(app)
      .post("/api/generate")
      .send({ productTitle: "Acme", productDetails: "Details.", selectedTypes: ["PRD", "UX"] });
    const types = res.body.data.documents.map((d: { type: string }) => d.type);
    expect(types).toEqual(["PRD", "UX"]);
  });

  it("produces ordered PRD, TRS, and UX content within budget", async () => {
    // Covers AT-PRD-SECTIONS, AT-TRS-SECTIONS, AT-UX-SEGMENTS, AT-PERF-GEN (PR-E2E-ACCEPTANCE).
    const start = Date.now();
    const res = await request(app)
      .post("/api/generate")
      .send({ productTitle: "Acme", productDetails: "Details.", selectedTypes: ["PRD", "TRS", "UX"] });
    const byType = Object.fromEntries(
      res.body.data.documents.map((d: { type: string; content: string }) => [d.type, d.content]),
    );
    expect(byType.PRD).toContain(PRD_SECTIONS[0]);
    expect(byType.TRS).toContain(TRS_SECTIONS[11]);
    expect(byType.UX).toContain(UX_SEGMENTS[1]);
    expect(Date.now() - start).toBeLessThan(10000);
  });
});
