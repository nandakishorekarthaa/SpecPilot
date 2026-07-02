import { describe, expect, it } from "vitest";
import { GenerationRequestSchema, DOC_TYPES } from "../../shared/src/contract";

describe("generation contract", () => {
  it("parses a valid generation request", () => {
    // Covers COMP-TYPES, FR-GEN-TRIGGER (PR-SHARED-CONTRACT).
    const parsed = GenerationRequestSchema.safeParse({
      productTitle: "Acme",
      productDetails: "A tool for teams.",
      selectedTypes: ["PRD"],
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects an unknown document type", () => {
    // Covers COMP-TYPES (PR-SHARED-CONTRACT).
    const parsed = GenerationRequestSchema.safeParse({
      productTitle: "Acme",
      productDetails: "A tool.",
      selectedTypes: ["BAD"],
    });
    expect(parsed.success).toBe(false);
    expect(DOC_TYPES).toContain("UX");
  });
});
