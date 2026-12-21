---
title: "Agentic Review Flow & Post-Implementation Test Proposal"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-21
stale_after: 2027-06-20
applies_to:
  - skills/agentic-review/
supersedes: []
related:
  - ./agent-verification-and-evals.md
  - ./testing-and-mutation.md
  - ./work-plane-and-delegation.md
---

# Agentic Review Flow & Post-Implementation Test Proposal

When implementation is fast, **review and test design** become the true quality bottleneck. Single-agent self-reviews rubber-stamp their own assumptions; specialized **independent reviewer agents** spawned on the diff catch unintended nuances before merge.

## 1. Three Independent Post-Implementation Reviewer Roles

Never let the implementing agent act as sole reviewer. After implementation + deterministic checks pass, spawn focused reviewers with fresh context:

1. **Behavior & Nuance Reviewer:**
   - Hunts for unintended behavior changes, subtle edge cases, race conditions, authorization gaps, N+1 queries, and spec drift.
   - Outputs only high-signal `file:line` findings (no style nitpick spam).
2. **UX & Effort-vs-Reward Reviewer:**
   - Evaluates the change from the user's and maintainer's perspective: Does this introduce friction, confusing states, or unnecessary complexity?
   - Explicitly scores **Effort vs. Reward (ROI)**: flags over-engineered abstractions (YAGNI) or high-leverage small polish wins.
3. **Post-Implementation Test Proposer:**
   - Inspects the exact diff and proposes the **minimum high-leverage test matrix** across:
     - **Unit (Functional Core):** Boundary values, invariants, error paths.
     - **Integration (Real Boundaries):** DB/query behavior, N+1 ceilings, internal collaborator graphs.
     - **E2E:** Critical user flows only.
     - **External Systems & Webhooks:** Signature/HMAC verification, **idempotency on duplicate delivery**, out-of-order events, retry/backoff + timeout handling, dead-letter/failure recovery (tested via MSW, WireMock, or local signed-payload replay harnesses).

## 2. Anti-Noise UX Rules

- **Consolidated summary:** Merge multi-agent findings into one structured report grouped by `Blocking`, `UX / ROI`, and `Proposed Tests`—never dump 15 scattered nitpick comments.
- **Deterministic pre-filter:** Run compilers, linters, and existing tests *before* spawning LLM reviewers so reviewers spend tokens on semantics, not syntax.
- **Bounded loops:** Cap automated review→fix rounds (e.g., max 2 iterations) before escalating ambiguous trade-offs to the human.

## Skill Implementing This Pillar

- **`agentic-review`** ([skills/agentic-review/SKILL.md](../../skills/agentic-review/SKILL.md))

## See Also

- [Agent Verification & Self-Evolving Skill Evals](./agent-verification-and-evals.md)
- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [Work Plane & Multi-Thread Delegation](./work-plane-and-delegation.md)
