---
title: "Extendable Architecture Philosophy"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/architecture-craft/
  - skills/grill-me/
supersedes: []
related:
  - ./testing-and-mutation.md
  - ./ui-craft-methodology.md
  - ./prior-art-and-ecosystem.md
---

# Extendable Architecture Philosophy

Architectural principles that make codebases bug-resistant, easy to reason about, easy to extend, and dramatically more reliable for AI coding agents.

## Three Structural Pillars

### 1. Deep Modules (John Ousterhout — *A Philosophy of Software Design*)
- **Rule:** Design modules with **small, simple public interfaces** hiding **rich, self-contained implementations**.
- **Anti-pattern:** Shallow wrapper sprawl (`controllers/` → `services/` → `managers/` → `helpers/` → `utils/`) where changing one rule requires traversing 8 thin files.
- **Why it matters for humans & agents:** Localized complexity keeps context small and prevents cross-file coupling regressions.

### 2. Parse, Don't Validate (Alexis King)
- **Rule:** At every untrusted system boundary (HTTP requests, CLI args, env vars, DB/JSON reads), immediately **parse** raw input into strict, narrow domain types (e.g., `NonEmptyString`, `VerifiedUser`, discriminated unions). Reject invalid data at the edge.
- **Anti-pattern:** Passing `string`, `any`, or nullable bags deep into business logic and scattering defensive `if (!x) throw` checks everywhere.
- **Why it matters:** Make invalid states unrepresentable. Internal code assumes domain invariants hold by construction—eliminating defensive boilerplate (`deslop`).

### 3. Functional Core, Imperative Shell (Gary Bernhardt)
- **Rule:**
  - **Functional Core:** Pure, deterministic business logic (data in → data out, zero side effects, zero I/O).
  - **Imperative Shell:** Thin outer layer handling I/O (DB queries, HTTP calls, filesystem, logging) that calls into the core.
- **Why it matters:** Directly enables [Classical / Functional Unit Testing](./testing-and-mutation.md) with zero mocks and makes mutation testing fast and high-signal.

## Feature Design & Review Discipline

1. **Interrogate Before Building (`grill-me`):** Before implementing any non-trivial feature, surface hidden assumptions, edge cases, invariants, data lifecycles, and failure modes through a short, focused interview.
2. **Prefer Extension Over Modification:** Model domain variants with discriminated unions, registries, or clear boundaries so adding a new case causes compile-time exhaustiveness checks rather than hunting down scattered `if/else` chains.
3. **Dual-Axis Code Review:** Review changes along two separate axes:
   - *Spec compliance:* Does it actually satisfy every requirement and edge case?
   - *Architectural taste:* Are modules deep, boundaries parsed, core pure, and diffs free of AI slop?

## See Also

- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [UI Craft Methodology](./ui-craft-methodology.md)
- [Prior Art & Agentic Taste Ecosystem](./prior-art-and-ecosystem.md)
