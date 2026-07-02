import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../server/src/http/app";

const app = createApp();

describe("export endpoint", () => {
  it("streams a Word file with a prefixed content-disposition", async () => {
    // Covers COMP-HTTPAPI, FR-EXPORT-WORD (PR-API-EXPORT).
    const res = await request(app)
      .post("/api/export")
      .send({ productTitle: "Acme", docType: "PRD", format: "word", content: "Body" });
    expect(res.status).toBe(200);
    expect(res.headers["content-disposition"]).toContain("acme-prd.docx");
  });

  it("streams a PDF file", async () => {
    // Covers COMP-HTTPAPI, FR-EXPORT-PDF (PR-API-EXPORT).
    const res = await request(app)
      .post("/api/export")
      .send({ productTitle: "Acme", docType: "TRS", format: "pdf", content: "Body" });
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toContain("application/pdf");
  });

  it("streams a UX mockup download", async () => {
    // Covers COMP-HTTPAPI, FR-EXPORT-UXDOWNLOAD (PR-API-EXPORT).
    const res = await request(app)
      .post("/api/export")
      .send({ productTitle: "Acme", docType: "UX", format: "mockup", content: "Body" });
    expect(res.status).toBe(200);
    expect(res.headers["content-disposition"]).toContain("acme-ux.html");
  });
});
