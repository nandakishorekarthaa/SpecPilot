# ADR-DETERMINISTIC — Deterministic template generation

- Status: Accepted
- Date: 2026-07-02
- Related decision: DEC-DETERMINISTIC
- Related design: [design.md](../design.md)

## Context

SpecPilot must generate a PRD, TRS, and UX Design Mockups from a product description
(FR-PRD-SECTIONS, FR-TRS-SECTIONS, FR-UX-SEGMENTS) with generation completing within 10 s for
most operations (NFR-PERF-GENLATENCY) and with no server-side retention of user content
(NFR-DATA-NOPERSIST). The generation engine choice affects predictability, cost, testability,
and data exposure.

## Decision

Generate documents from deterministic, template-driven functions in the pure core
(COMP-PRDGEN, COMP-TRSGEN, COMP-UXGEN) behind IFACE-GENSVC. No external language-model provider
is called in this scope.

## Alternatives considered

- Hosted language model: richer prose, but adds latency variance, key management, cost, and an
  external data path that conflicts with NFR-DATA-NOPERSIST.
- Local small model: avoids the external data path but adds build weight and nondeterministic
  output that is harder to test.

## Consequences

- Output is predictable and unit-testable with golden fixtures.
- Output tone is template-bound (RISK-DETERMINISM).
- A future model adapter can replace the core generators behind IFACE-GENSVC without changing
  the HTTP or UI layers. Revisit trigger: a request for model-generated prose.
