import { readFileSync } from "node:fs";

// Prints a checker-friendly coverage line from the v8 json-summary report.
const summary = JSON.parse(
  readFileSync(new URL("../coverage/coverage-summary.json", import.meta.url), "utf-8"),
);
const pct = summary.total.lines.pct;
console.log(`Coverage: ${pct}%`);
