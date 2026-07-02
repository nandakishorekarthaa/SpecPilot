import { describe, expect, it } from "vitest";
import { buildWord, buildPdf, buildMockup } from "../../server/src/app/exportService";

describe("export service", () => {
  it("builds a Word document buffer with a prefixed filename", async () => {
    // Covers COMP-EXPORTSVC, FR-EXPORT-WORD (PR-APP-EXPORTSVC).
    const file = await buildWord("# Acme\n\nBody", "Acme", "PRD");
    expect(file.filename).toBe("acme-prd.docx");
    expect(file.buffer.length).toBeGreaterThan(0);
  });

  it("builds a PDF document buffer", () => {
    // Covers COMP-EXPORTSVC, FR-EXPORT-PDF (PR-APP-EXPORTSVC).
    const file = buildPdf("Acme content", "Acme", "TRS");
    expect(file.filename).toBe("acme-trs.pdf");
    expect(file.buffer.subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("builds a downloadable UX mockup file", () => {
    // Covers COMP-EXPORTSVC, FR-EXPORT-UXDOWNLOAD (PR-APP-EXPORTSVC).
    const file = buildMockup("<journey>", "Acme", "UX");
    expect(file.filename).toBe("acme-ux.html");
    expect(file.buffer.toString()).toContain("<!doctype html>");
  });
});
