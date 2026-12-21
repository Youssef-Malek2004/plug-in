---
name: agentic-review
description: Use when reviewing a completed feature or PR to spawn independent multi-agent reviewers that catch unintended behavior/nuances, critique UX and effort-vs-reward ROI, and propose unit/integration/E2E plus external webhook/system integration tests.
---

# Agentic Review — Multi-Agent Post-Implementation Review & Test Proposal

Never rely on the implementing agent to self-review. After deterministic gates (build, typecheck, linters, existing tests) pass, run **three independent review passes** in fresh contexts on the actual diff.

## 1. Spawn Three Independent Reviewer Personas

1. **Behavior & Nuance Reviewer:**
   - Audits the diff for unintended behavior changes, subtle edge cases, concurrency/race conditions, auth/security flaws, N+1 queries, and spec drift.
   - On streaming or multi-threaded diffs (`>2` files, audio/SSE/WebSocket streams, callbacks), explicitly checks **cross-thread stream/resource closure**, **partial-JSON/EOF decode on abort**, and **cancelling side effects/tool calls + rolling back state after an interrupt**.
   - Reports only high-signal `file:line` defects from the actual diff (no style nitpicks; never fabricate `file:line` paths if no real source files were provided—ask for the diff or tag hypotheticals `(illustrative)`).
2. **UX & Effort-vs-Reward Reviewer:**
   - Evaluates user-facing friction, error/empty states, API ergonomics, and maintainability.
   - Scores **Effort vs. Reward (ROI)**: calls out over-engineered abstractions (YAGNI) to simplify, and flags low-effort / high-impact UX wins worth taking immediately.
3. **Post-Implementation Test Proposer:**
   - Inspects every changed branch and proposes the minimal high-leverage test matrix:
     - **Unit (Functional Core):** Boundary values, invariants, error paths (Classical school, zero mock fluff).
     - **Integration:** Real DB/query behavior, N+1 query-count ceilings, internal collaborator graphs.
     - **E2E:** Critical user journeys only.
     - **External Systems & Webhooks:** How the system responds to real external events—**HMAC/signature verification**, **idempotency on duplicate delivery**, **out-of-order events**, **timeouts/retries/backoff**, and **malformed payloads** (simulated via MSW, WireMock, or local signed webhook replay).

## 2. Consolidated Output Format (Low-Noise UX)

Merge all reviewer outputs into **one** concise, actionable summary (never scattered comment spam):

- **`Blocking`:** Correctness, security, data-loss, or spec violations (`file:line` + concrete fix).
- **`UX & Effort-vs-Reward`:** High-ROI polish wins or complexity to cut.
- **`Proposed Test Matrix`:** Concrete Unit / Integration / E2E / Webhook test cases to add now.

Cap automated review→fix loops at **2 iterations**; escalate ambiguous product trade-offs directly to the user.
