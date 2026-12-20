---
name: formal-verify
description: Use when formally verifying or proving invariants on critical algorithms, state machines, auth rules, ledgers, or distributed protocols using Lean 4, Quint/TLA+, Dafny, z3-solver, or JS/TS property-based model checking (fast-check).
---

# Formal Verify — Code Proofs & Model Checking (Vericoding)

Exploit the asymmetry of formal verification: finding a proof can take iterations, but **checking it is 100% mechanical**—zero hallucinations pass a sound proof kernel.

## 1. Choose the Right Proof Level (ROI First)

Do not formally prove UI layout or glue code. Match the tool to the risk:

| Risk / Domain | Tooling | What It Proves |
| :--- | :--- | :--- |
| **Pure JS/TS or Python invariants & state transitions** | **`fast-check`** (`fc.modelRun`), **`Hypothesis`** | Exhaustive adversarial inputs + minimal shrunk counterexamples. |
| **Auth policies, quotas, pricing bounds, scheduling** | **`z3-solver`** (JS/TS WASM or Python), **Dafny** | SMT-checked unsatisfiability of invalid states across *all* inputs. |
| **Distributed workflows, retries, webhooks, concurrency** | **Quint** (TS-like syntax over TLA+), **TLA+** | Safety & liveness across all message/thread interleavings. |
| **Core algorithms, ledgers, protocol kernels** | **Lean 4** | Machine-checked mathematical theorems verified by Lean's kernel. |

## 2. Vericoding Workflow

1. **Isolate the Functional Core:** Extract the critical state machine or algorithm into a pure, side-effect-free kernel with narrow types.
2. **State invariants & pre/postconditions first:** Write concrete properties before implementation (e.g., *conservation of funds*, *idempotency under duplicate delivery*, *no negative balance*, *termination*).
3. **Verify mechanically with zero escape hatches:**
   - Run the actual checker (`lake build`, `quint verify`, `dafny verify`, `z3`, or `vitest`/`pytest` running `fast-check`/`z3-solver`) and include raw command output for any `VERIFIED` claim. Prefer 1 verified core proof over 3 unrun parallel specs.
   - **Ban escape hatches:** Zero `sorry`, `admit`, `assume false`, or skipped assertions.
   - If the checker binary is unavailable in the current environment, report `UNVERIFIED` with the exact verification command—never claim a proof passed by inspection.
4. **Link proof to production code:** Keep the spec/proof next to the module (`*.lean`, `*.qnt`, `*.prop.test.ts`) and run it in CI so code and proof cannot drift apart.
