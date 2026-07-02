// @vitest-environment jsdom
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { App } from "../../web/src/App";

describe("app integration", () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        data: { documents: [{ type: "PRD", title: "Acme PRD", content: "prd body" }] },
      }),
    })) as unknown as typeof fetch;
  });

  it("generates and renders output from user input", async () => {
    // Covers PR-E2E-ACCEPTANCE.
    render(<App />);
    fireEvent.change(screen.getByLabelText("Product Title"), { target: { value: "Acme" } });
    fireEvent.change(screen.getByLabelText("Product Details"), { target: { value: "Details." } });
    fireEvent.click(screen.getByLabelText("Product Requirements Document"));
    fireEvent.click(screen.getByRole("button", { name: "Generate" }));
    const output = await screen.findByLabelText("PRD content");
    expect((output as HTMLTextAreaElement).value).toContain("prd body");
  });
});
