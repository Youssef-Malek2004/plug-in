---
name: agent-routing
description: Use when orchestrating multi-agent tasks to separate thinking/deciding, fast execution, and independent verification across cost- and reasoning-matched model tiers (Neon/Opus Medium for deciding and verifying; Opus/Neon Low or Helium Medium for execution).
---

# Agent Routing — Decider → Executor → Verifier Framework

Match model reasoning depth to the **role**, not one expensive setting for everything. Spend reasoning tokens on **decisions and verification**, and keep **execution** fast, scoped, and cheap.

## 1. The Three Roles & Default Model Tiers

| Role | Responsibility | Default Model Tier |
| :--- | :--- | :--- |
| **1. Decider (Thinker)** | Runs `grill-me`, locks invariants & architecture (`architecture-craft`), slices tasks (`work-plane`), and writes a self-contained execution brief. | **Gemini Neon (Medium)** or **Claude Opus (Medium)** |
| **2. Executor (Builder)** | Implements the locked brief in an isolated worktree (`files_owned`, acceptance criteria, local tests). Does not re-litigate architecture. | **Claude Opus (Low)**, **Gemini Neon (Low)**, or **Gemini Helium (Medium)** |
| **3. Verifier (Independent Judge)** | Fresh context (never the Executor). Runs deterministic gates first, then grades diff against the Decider's spec (`agentic-review`, `verifier`, `ui-audit`). | **Gemini Neon (Medium)** or **Claude Opus (Medium)** *(prefer cross-model from Executor)* |

## 2. Handoff Contract (Zero Ambiguity)

1. **Decider → Executor Brief:** Must include exact goal, `files_owned`, invariants, non-goals, and exact `verify_command`s so a Low/Medium-fast model executes cleanly on the first pass.
2. **Executor → Verifier Artifact:** Hand over the actual diff/commit plus raw deterministic command outputs (build, typecheck, tests, linters).
3. **Cross-Model Verification:** When available, pair an Executor from one family/tier with a Verifier from another (e.g., Helium/Opus Low executes → Neon/Opus Medium verifies) to break correlated blind spots.

## 3. Escalation & Budget Rules

- **Mandatory triad trigger:** Any non-trivial change (`>2` files, concurrency/threading, streaming I/O, or a new module) **must** run **Plan-First** (interfaces, invariants, failure modes, concurrency model) → **Executor** → **deterministic gates** → **independent fresh-context Verifier** (`agentic-review`, ideally cross-model). Never self-review non-trivial code in the same thread.
- **Max 2 fix loops:** If the Verifier rejects the Executor's output twice on the same issue, stop looping and escalate back to the **Decider** to revise the spec or take over.
- **Ambiguity escalates immediately:** If the Executor hits an unspecified edge case or architectural conflict, it must stop and ask the **Decider** rather than guessing.
- **Trivial tasks skip the triad:** Single-file typos or 5-line fixes run directly in one pass without spawning three agents.
