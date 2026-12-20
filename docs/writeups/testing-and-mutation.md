---
title: "Testing & Mutation Testing Philosophy"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/testing-craft/
  - skills/mutation-test/
supersedes: []
related:
  - ./extendable-architecture.md
  - ./ui-craft-methodology.md
  - ./agent-verification-and-evals.md
---

# Testing & Mutation Testing Philosophy

Eliminate mock-heavy, brittle "fluff" unit tests and replace them with refactor-resistant behavioral tests backed by deterministic test-fluff linting and diff-scoped mutation testing across **JS/TS (UI + Backend)**, **Python (Backend + Data + ML/AI)**, and **Go (High-Throughput Backend/Systems)**.

## Why Default AI Testing Fails

1. **The London School / Over-Mocking Trap:** Left unguided, agents mock every internal collaborator and assert call counts (`expect(service.save).toHaveBeenCalledTimes(1)`). Any internal refactor breaks dozens of tests even when behavior is unchanged.
2. **The "Green Test" Illusion:** Agents optimize for passing tests and high line coverage, writing weak assertions (`toBeDefined()`, `assert out is not None`) that execute lines without verifying business logic or data/ML invariants.

## Core Testing Principles

### 1. Classical (Detroit) School — Vladimir Khorikov
- **Use real internal collaborators:** Test a unit of *observable behavior*, not a single isolated class wrapped in mocks.
- **Mock only unmanaged out-of-process boundaries:** External HTTP APIs, payment/email gateways, system clocks, randomness, or paid model inference endpoints. Never mock your own domain logic.
- **Prefer output & state verification over interaction verification:** Assert return values, invariants, and resulting state transitions—never internal method call sequences.

### 2. The Testing Trophy Across Our 3 First-Class Stacks
- **TypeScript / JS (UI + Backend):** `Vitest` + `fast-check` for pure functional core; Testing Library / `Playwright` querying accessible roles for UI; `MSW` + in-memory SQLite/Testcontainers for integration.
- **Python (Backend, Data Systems & ML/AI):** `pytest` + `Hypothesis` for invariants; golden data fixtures testing idempotency, nulls, Unicode/Arabic RTL, schema drift, tensor shapes, NaN/Inf guards, and seeded determinism.
- **Go (Backend & Systems):** Table-driven `go test -race` against exported package APIs (`package foo_test`), `httptest.NewServer`, and `testcontainers-go`.

### 3. Deterministic Test-Fluff Auditing (`lint-tests.mjs`)
Run `node skills/testing-craft/scripts/lint-tests.mjs --dir <path>` to deterministically flag:
- Weak/tautological-only assertions (`toBeDefined`, `toBeTruthy`, `is not None` without concrete value checks).
- Interaction-only mock tests (`toHaveBeenCalled*` / `assert_called*` without state/output assertions) and over-mocking density.
- Assertion-less tests and `.only` / `.skip` / `t.Skip` leaks.

## Diff-Scoped Mutation Testing

Mutation testing injects synthetic bugs (flipping `>=` to `>`, removing conditionals, altering math) and checks whether the test suite fails ("kills" the mutant).

1. **Scope strictly to the diff:**
   - **JS / TypeScript:** **Stryker** (`npx stryker run --incremental -m <changed-files>`).
   - **Python:** **`mutmut`** (`mutmut run --paths-to-mutate <changed-files>` on pure CPU domain/preprocessing modules).
   - **Go:** **`gremlins`** (`gremlins unleash --diff <base-branch> ./...`).
2. **Pragmatic thresholds (75–85%):** Triage surviving mutants into *real assertion gaps* (add behavioral test), *dead code* (delete it), or *equivalent mutants* (ignore).
3. **Never weaken tests to pass:** Existing test assertions are read-only gates during implementation.

## Skills Implementing This Capstone

- **`testing-craft`** ([skills/testing-craft/SKILL.md](../../skills/testing-craft/SKILL.md)) + [stack-playbooks.md](../../skills/testing-craft/references/stack-playbooks.md) + [lint-tests.mjs](../../skills/testing-craft/scripts/lint-tests.mjs)
- **`mutation-test`** ([skills/mutation-test/SKILL.md](../../skills/mutation-test/SKILL.md)) + [mutation-toolchains.md](../../skills/mutation-test/references/mutation-toolchains.md)

## See Also

- [Extendable Architecture Philosophy](./extendable-architecture.md)
- [Agent Verification & Self-Evolving Skill Evals](./agent-verification-and-evals.md)
- [UI Craft Methodology](./ui-craft-methodology.md)
