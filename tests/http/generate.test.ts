import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../server/src/http/app";

const app = createApp();

describe("generate endpoint", () => {
  it("returns generated documents for a valid request", async () => {
    // Covers COMP-HTTPAPI, FR-GEN-TRIGGER (PR-API-HTTP).
    const res = await request(app)
      .post("/api/generate")
      .send({ productTitle: "Acme", productDetails: "Details.", selectedTypes: ["PRD"] });
    expect(res.status).toBe(200);
    expect(res.body.data.documents[0].type).toBe("PRD");
  });

  it("returns an error envelope and no-store headers on invalid input", async () => {
    // Covers COMP-HTTPAPI (PR-API-HTTP).
    const res = await request(app).post("/api/generate").send({ productTitle: "Acme" });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBeDefined();
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["cache-control"]).toBe("no-store");
  });
});
