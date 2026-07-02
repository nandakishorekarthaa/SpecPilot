import type { ReactNode } from "react";
import { HelpPanel } from "./HelpPanel";

/** Root layout and header for COMP-APPSHELL. */
export function AppShell({ children }: { children: ReactNode }): JSX.Element {
  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "24px" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "var(--text-primary)" }}>SpecPilot</h1>
        <HelpPanel />
      </header>
      <main>{children}</main>
    </div>
  );
}
