---
name: verifier
description: Use when building verifiers, graders, or evaluation harnesses for AI agents, workflows, or software features. Enforces deterministic-first verification, read-only test gates, calibrated binary LLM-as-judge rubrics, and honest UNVERIFIED reporting.
---

# Verifier — Multi-Layer Agent Verification & Eval Design

Never let an authoring agent grade its own work on vibes. Build verification into the harness so correctness is proved with executable evidence.

## 1. The Verification Pyramid (Build Bottom-Up)

1. **Layer 1 — Deterministic Code Graders (Default & Mandatory First):**
   - Compilers/typecheckers (`tsc`, `mypy`, `cargo check`), linters, schema validators, AST/regex invariants, unit/integration tests, and diff-scoped mutation tests.
   - **Read-only test gate:** Treat existing eval fixtures and test assertions as read-only during implementation. An agent must never delete or weaken a test to make a run green.
2. **Layer 2 — Runtime & Environment Verifiers:**
   - Real execution checks: browser rendering & accessibility checks for UI, HTTP contract tests for APIs, fixed scalar benchmark scripts for ML/research.
   - **Honest `UNVERIFIED` rule:** If a required runtime verifier (e.g., headless browser, GPU, staging DB) is unavailable in the current environment, report `UNVERIFIED / UNKNOWN` explicitly. Never simulate or claim a pass.
3. **Layer 3 — Calibrated LLM-as-Judge (Only for Semantic Criteria):**
   - Use an **independent** reviewer/grader agent (fresh context, not the author).
   - **Binary pass/fail per criterion:** Replace vague 1–10 scores with concrete binary checks (e.g., *"Does every destructive action require explicit confirmation?"* -> `PASS | FAIL | UNKNOWN`).
   - **Critique before verdict:** Require the judge to cite `file:line` or runtime evidence *before* emitting the pass/fail decision.

## 2. Designing a Verifier for a New Task or Pipeline

1. **List failure modes first:** Write down the top 3–5 concrete ways an agent can produce a plausible-looking but broken output (e.g., silent mock passing, broken keyboard focus, stale links, metric gaming).
2. **Map each failure mode to the cheapest deterministic check:** Prefer a 50ms script over an LLM judge whenever a structural signal exists.
3. **Add an independent finish pass:** Before handoff, run all deterministic checks + any semantic rubric against the actual diff and report exact command output, pass counts, and any `UNVERIFIED` gaps.
4. **Promote regressions into permanent checks:** Every time a bug slips past verification, add a deterministic test or eval case *before* fixing the prompt or code.
