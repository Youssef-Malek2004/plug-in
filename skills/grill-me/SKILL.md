---
name: grill-me
description: Use when starting any non-trivial feature, architecture change, or product spec to interview the user with focused, high-leverage questions that uncover hidden invariants, edge cases, failure modes, and trade-offs before coding.
---

# Grill Me — Pre-Build Discovery & Spec Interrogation

Shift the cost of discovering ambiguity from expensive code rewrites to cheap upfront questions. Never blindly guess on material design decisions.

## 1. Rules of Engagement

1. **Read the codebase & `docs/INDEX.md` first:** Never ask the user anything you can answer directly from existing code, schemas, or docs.
2. **Ask 3–6 sharp, atomic, decision-forcing questions at a time** (one decision per item—no compound multi-bullet questions or 25-question walls). Offer a concrete recommended default for each so the user can reply with overrides only.
3. **Probe the real risk axes:**
   - **Data & Invariants:** What must *never* happen? (e.g., double-charges, negative balances, orphaned records, dialect/encoding assumptions).
   - **Failure Modes & Retries:** What happens on timeouts, duplicate webhooks, partial failures, or 2×–10× load spikes?
   - **Boundaries & Ownership:** Which external systems, auth/tenant boundaries, or surface archetypes (Operational Portal vs. Marketing) apply?
   - **Non-Goals & Scope:** What are we explicitly *not* building in v1?
   - **Verification Criteria:** How will we prove it works (unit/integration, mutation floor, load test, browser check, or formal invariant)?

## 2. Converge & Lock the Spec

Once answers resolve all material unknowns:
1. Summarize the agreed contract in a tight, scannable spec (Goal, Invariants, Edge Cases, Non-Goals, Verification Plan).
2. Hand off cleanly into `work-plane` (for multi-task delegation), `writeup` (for an ADR), or direct implementation.
