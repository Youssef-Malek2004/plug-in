---
name: mutation-test
description: Use when auditing test assertion strength on critical or newly modified code using diff-scoped incremental mutation testing (Stryker for JS/TS, mutmut for Python, gremlins for Go). Exposes weak AI-generated tests and guides surviving-mutant triage.
---

# Mutation Test — Proving Assertions Actually Catch Bugs

High line coverage only proves code was *executed*, not *verified*. Mutation testing injects synthetic bugs (flipping `>=` to `>`, negating conditions, altering math/returns) and proves your tests actually fail when behavior breaks.

## 1. Where & When to Run Mutation Testing

- **Scope strictly to the diff:** Never mutate an entire repository on every commit. Mutate only the files modified in the current branch/PR.
- **Target high-stakes logic:** Focus on domain rules, state machines, parsers, auth/permissions, pricing, data transforms, and ML preprocessing (e.g., Arabic normalization/diacritization)—skip thin UI layout wrappers, generated code, and static config.
- **Pragmatic floor, not 100%:** Aim for **75–85% mutation score** on modified domain modules. Chasing 100% wastes time on equivalent mutants.

## 2. Diff-Scoped Toolchain Commands

Load exact setup flags and config templates from [references/mutation-toolchains.md](references/mutation-toolchains.md):
- **JS / TypeScript:** `npx stryker run --incremental -m <changed-files>`
- **Python:** `mutmut run --paths-to-mutate <changed-files>` (paired with fast `pytest -q`)
- **Go:** `gremlins unleash --diff <base-branch> ./...`

## 3. Surviving-Mutant Triage Loop

For every surviving mutant reported on your diff:

1. **Classify the survivor:**
   - **Real assertion gap (most common):** The test executed the line but didn't assert the boundary/edge behavior (e.g., `>=` mutated to `>` survived because no boundary test existed). → **Add a behavioral test** asserting the exact boundary or invariant.
   - **Dead / redundant code:** A branch or defensive check can be deleted without changing behavior. → **Delete the dead code** instead of writing a pointless test for it.
   - **Equivalent mutant:** The syntactic change is semantically identical. → Document/ignore and move on.
2. **Never game the score:** Never write brittle mock-call assertions or loosen production invariants just to kill a mutant; kill mutants through real observable inputs and outputs.
3. **Honest `UNVERIFIED` rule:** If the mutation tool (`stryker`, `mutmut`, `gremlins`) is not installed in the current environment, report `UNVERIFIED` with the exact diff-scoped command to run—never claim mutation coverage was checked.
