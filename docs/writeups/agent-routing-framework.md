---
title: "Agent Routing Framework (Decider → Executor → Verifier)"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-21
stale_after: 2027-06-20
applies_to:
  - skills/agent-routing/
supersedes: []
related:
  - ./work-plane-and-delegation.md
  - ./agentic-review-and-flow.md
  - ./agent-verification-and-evals.md
---

# Agent Routing Framework (Decider → Executor → Verifier)

Running every step on maximum reasoning wastes latency and quota; running planning or verification on weak models leaks bugs. Split work into **three roles** matched to model tiers.

## The Three-Role Routing Model

1. **Decider (Thinker) — `Neon Medium` / `Opus Medium`:**
   - Runs `grill-me`, locks architecture and invariants, slices tasks on `work-plane`, and writes a self-contained execution brief.
2. **Executor (Builder) — `Opus Low` / `Neon Low` / `Helium Medium`:**
   - Executes the locked brief fast in an isolated worktree without re-litigating design choices.
3. **Verifier (Independent Judge) — `Neon Medium` / `Opus Medium`:**
   - Runs in a fresh context (never the Executor, ideally cross-model), executes deterministic gates first, and grades the diff against the original spec.

## Guardrails

- **Self-contained briefs:** Fast executors only perform well when `files_owned`, invariants, and `verify_command`s are explicit.
- **2-loop escalation cap:** Two failed verification passes escalate back to the Decider rather than thrashing.
- **Right-size:** Skip the 3-agent triad for trivial one-file edits.

## Skill Implementing This Framework

- **`agent-routing`** ([skills/agent-routing/SKILL.md](../../skills/agent-routing/SKILL.md))

## See Also

- [Work Plane & Multi-Thread Delegation](./work-plane-and-delegation.md)
- [Agentic Review Flow & Post-Implementation Test Proposal](./agentic-review-and-flow.md)
- [Agent Verification & Self-Evolving Skill Evals](./agent-verification-and-evals.md)
