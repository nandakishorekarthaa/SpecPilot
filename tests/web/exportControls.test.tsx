// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ExportControls } from "../../web/src/features/export/ExportControls";

function stubFetchBlob() {
  globalThis.fetch = vi.fn(async () => ({
    ok: true,
    blob: async () => new Blob(["file"]),
  })) as unknown as typeof fetch;
}

describe("export controls", () => {
  it("exports to Word and PDF with a title-prefixed filename", async () => {
    // Covers COMP-EXPORTUI, FR-EXPORT-WORD, FR-EXPORT-PDF, AT-EXPORT-WORDPDF (PR-WEB-EXPORTUI).
    stubFetchBlob();
    const onDownload = vi.fn();
    render(<ExportControls productTitle="Acme" docType="PRD" content="body" onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: "Export Word" }));
    fireEvent.click(screen.getByRole("button", { name: "Export PDF" }));
    await waitFor(() => expect(onDownload).toHaveBeenCalledTimes(2));
    expect(onDownload.mock.calls[0][0]).toBe("acme-prd.docx");
    expect(onDownload.mock.calls[1][0]).toBe("acme-prd.pdf");
  });

  it("downloads UX mockups for a UX document", async () => {
    // Covers FR-EXPORT-UXDOWNLOAD, AT-EXPORT-UX (PR-WEB-EXPORTUI).
    stubFetchBlob();
    const onDownload = vi.fn();
    render(<ExportControls productTitle="Acme" docType="UX" content="body" onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: "Download UX" }));
    await waitFor(() => expect(onDownload).toHaveBeenCalledTimes(1));
    expect(onDownload.mock.calls[0][0]).toBe("acme-ux.html");
  });
});
