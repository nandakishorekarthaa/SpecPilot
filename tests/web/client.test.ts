import { describe, expect, it, vi } from "vitest";
import {
  generateDocuments,
  exportDocument,
  ApiClientError,
} from "../../web/src/api/client";

describe("API client", () => {
  it("returns generation data on success", async () => {
    // Covers COMP-APICLIENT, FR-GEN-TRIGGER (PR-WEB-APICLIENT).
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      json: async () => ({ data: { documents: [{ type: "PRD", title: "t", content: "c" }] } }),
    })) as unknown as typeof fetch;
    const res = await generateDocuments(
      { productTitle: "Acme", productDetails: "d", selectedTypes: ["PRD"] },
      fetchImpl,
    );
    expect(res.documents[0].type).toBe("PRD");
  });

  it("maps an error envelope to an ApiClientError", async () => {
    // Covers COMP-APICLIENT (PR-WEB-APICLIENT).
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      json: async () => ({ error: { code: "VALIDATION_FAILED", message: "bad" } }),
    })) as unknown as typeof fetch;
    await expect(
      generateDocuments(
        { productTitle: "", productDetails: "", selectedTypes: [] },
        fetchImpl,
      ),
    ).rejects.toBeInstanceOf(ApiClientError);
  });

  it("returns a blob for exports", async () => {
    // Covers COMP-APICLIENT (PR-WEB-APICLIENT).
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      blob: async () => new Blob(["x"]),
    })) as unknown as typeof fetch;
    const blob = await exportDocument(
      { productTitle: "Acme", docType: "PRD", format: "word", content: "c" },
      fetchImpl,
    );
    expect(blob).toBeInstanceOf(Blob);
  });
});
