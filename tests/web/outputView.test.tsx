// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { OutputView } from "../../web/src/features/output/OutputView";
import type { GeneratedDocument } from "../../shared/src/contract";

const docs: GeneratedDocument[] = [
  { type: "PRD", title: "PRD", content: "prd body" },
  { type: "TRS", title: "TRS", content: "trs body" },
];

describe("output view", () => {
  it("shows a segment only for generated types and switches between them", () => {
    // Covers COMP-OUTPUTVIEW, FR-VIEW-SEGMENTED, FR-VIEW-ONLYSELECTED, AT-VIEW-SWITCH (PR-WEB-OUTPUTVIEW).
    render(<OutputView documents={[docs[0]]} />);
    expect(screen.getByRole("tab", { name: "PRD" })).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: "TRS" })).toBeNull();
  });

  it("retains edits when switching segments", () => {
    // Covers FR-EDIT-UPDATE, FR-EDIT-PERSISTVIEW, AT-EDIT-TEXT (PR-WEB-OUTPUTVIEW).
    render(<OutputView documents={docs} />);
    fireEvent.change(screen.getByLabelText("PRD content"), { target: { value: "edited prd" } });
    fireEvent.click(screen.getByRole("tab", { name: "TRS" }));
    fireEvent.click(screen.getByRole("tab", { name: "PRD" }));
    expect((screen.getByLabelText("PRD content") as HTMLTextAreaElement).value).toBe("edited prd");
  });

  it("replaces prior output when regenerated documents arrive", () => {
    // Covers FR-REGEN-REPLACE, AT-REGEN-UPDATE (PR-WEB-OUTPUTVIEW).
    const { rerender } = render(<OutputView documents={docs} />);
    fireEvent.change(screen.getByLabelText("PRD content"), { target: { value: "edited prd" } });
    rerender(<OutputView documents={[{ type: "PRD", title: "PRD", content: "fresh prd" }]} />);
    expect((screen.getByLabelText("PRD content") as HTMLTextAreaElement).value).toBe("fresh prd");
  });
});
