---
name: testing-craft
description: Use when writing, reviewing, or refactoring tests across TypeScript/JS (UI & backend), Python (backend, data, ML/AI), or Go. Enforces Classical-school functional behavioral tests, eliminates mock-heavy and weak-assertion AI fluff, and runs the deterministic test-fluff auditor.
---

# Testing Craft — Behavioral Tests Over Mock-Heavy Fluff

Tests exist to give **refactoring confidence** and catch **real behavioral regressions**—never to inflate line coverage or mirror internal implementation details.

## 1. Core Principles (Language-Agnostic)

1. **Classical (Detroit) School Over London School:**
   - Test a **unit of observable behavior** (input → output or state transition), never a single class isolated behind a wall of mocks.
   - Use **real internal collaborators** (domain modules, parsers, formatters, value objects).
   - **Mock only unmanaged out-of-process boundaries:** third-party HTTP APIs, payment/email gateways, system clocks, randomness, or paid LLM/TTS inference APIs. Never mock your own domain logic or internal helpers.
2. **Kill Weak & Tautological Assertions:**
   - Ban tests whose only assertions are `toBeDefined()`, `toBeTruthy()`, `assert result is not None`, or `isinstance(res, dict)`.
   - Assert exact domain outcomes, invariants, error types, and persisted state.
3. **Functional Core → Pure Input/Output Tests:**
   - Pure business logic, parsers, pricing, diacritizers, and data transforms must be tested with **zero mocks** via table-driven tests and property-based invariants (`fast-check`, `Hypothesis`).
4. **Real Boundaries for Integration (Testing Trophy):**
   - Prefer realistic integration tests (in-memory SQLite / Testcontainers for DBs, MSW for HTTP boundaries, real temp dirs for file pipelines) over mock-heavy repository unit tests.
   - For **UI**: assert user-visible roles, labels, and state transitions (Testing Library / Playwright), never internal component state or CSS class names.
   - For **Data & ML/AI**: test schema contracts, idempotency, null/skew edge cases, tensor shapes, NaN/Inf guards, deterministic seeded runs, and golden eval fixtures—never mock away the data pipeline itself.
5. **Read-Only Test Integrity:**
   - Never delete, `.skip`, or weaken an existing assertion just to make a test suite green. Fix the implementation or explicitly confirm a deliberate behavior change.

## 2. Stack Playbooks

Load [references/stack-playbooks.md](references/stack-playbooks.md) when setting up or writing tests in:
- **TypeScript / JS (UI + Backend):** Vitest, Testing Library, Playwright, MSW, Testcontainers.
- **Python (Backend + Data + ML/AI):** `pytest`, `Hypothesis`, golden data/ML invariant fixtures.
- **Go (Backend + Systems):** table-driven `go test -race`, `testcontainers-go`.

## 3. Mandatory Verification Before Finishing

1. Run the deterministic test-fluff auditor on modified test files:
   ```bash
   node skills/testing-craft/scripts/lint-tests.mjs --dir <test-path>
   ```
2. Fix all flagged **weak-assertion**, **interaction-only mock**, **assertion-less**, and **`.only`/`.skip`** defects.
3. For critical domain logic touched in the diff, follow up with the `mutation-test` skill to prove assertions actually kill real bugs.
