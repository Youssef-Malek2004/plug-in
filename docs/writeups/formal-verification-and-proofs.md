---
title: "Formal Verification & Code Proofs (Vericoding)"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/formal-verify/
supersedes: []
related:
  - ./testing-and-mutation.md
  - ./agent-verification-and-evals.md
  - ./extendable-architecture.md
---

# Formal Verification & Code Proofs (Vericoding)

"Vericoding" pairs AI code generation with **machine-checked mathematical proofs**. It exploits a fundamental asymmetry: **finding a proof is hard, but checking a proof is 100% mechanical**—making it impossible for an AI hallucination to pass a sound proof kernel.

## When Proofs Beat Tests (and When They Don't)

- **Use formal verification / model checking for:** Financial ledgers & conservation invariants, auth/permission policies, distributed consensus/retry/idempotency state machines, concurrency protocols, parsers, and safety-critical scheduling.
- **Stick to behavioral + mutation tests for:** UI layout, glue code, CRUD endpoints, and rapidly changing prototypes.

## The Practical Verification Ladder

| Level | Tooling | Best For | Effort / Guarantee |
| :--- | :--- | :--- | :--- |
| **1. Property-Based Invariants** | **`fast-check`** (JS/TS), **`Hypothesis`** (Python) | Pure Functional Core functions, round-trip serializers, idempotency, state-machine model testing (`fc.modelRun`). | Low effort; explores thousands of adversarial inputs + shrinks counterexamples. |
| **2. SMT Constraint Proofs** | **`z3-solver`** (JS/TS WASM & Python), **Dafny** | Proving authorization rules, pricing/quota bounds, scheduling constraints, and postconditions across *all* inputs. | Medium effort; automated SMT solver checks exhaustively. |
| **3. Protocol Model Checking** | **Quint** (TS-like syntax over TLA+), **TLA+** | Distributed workflows, async queues, webhook retries, leader election, race conditions, and deadlock freedom. | Medium effort; catches subtle interleaving bugs tests miss. |
| **4. Full Theorem Proving** | **Lean 4** (plus emerging TS→Dafny/Lean bridges like *LemmaScript*) | Core algorithms, cryptographic/protocol kernels, and mathematically airtight invariants verified by Lean's kernel. | Higher effort; strongest possible mathematical guarantee. |

## Agentic Vericoding Workflow

1. **Isolate the critical kernel:** Extract the invariant-heavy logic into a pure, self-contained Functional Core module.
2. **State invariants & pre/postconditions first:** Write the mathematical properties before writing implementation (e.g., *balance never negative*, *total supply conserved*, *duplicate webhook delivery is idempotent*).
3. **Iterate against the checker, not vibes:** Let the agent refine code + proof/spec against `lake build` (Lean 4), `quint verify`, `dafny verify`, or `fast-check` / `z3-solver` until the checker exits `0` with **zero `sorry` / `admit` / skipped axioms**.

## Skill Implementing This Pillar

- **`formal-verify`** ([skills/formal-verify/SKILL.md](../../skills/formal-verify/SKILL.md))

## See Also

- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [Agent Verification & Self-Evolving Skill Evals](./agent-verification-and-evals.md)
- [Extendable Architecture Philosophy](./extendable-architecture.md)
