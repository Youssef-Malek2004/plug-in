---
title: "Agent Verification & Self-Evolving Skill Evals"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/verifier/
  - skills/skill-eval/
  - skills/retro/
  - .github/workflows/verify.yml
supersedes: []
related:
  - ./documentation-philosophy.md
  - ./testing-and-mutation.md
  - ./prior-art-and-ecosystem.md
---

# Agent Verification & Self-Evolving Skill Evals

As code generation becomes cheap, the real bottleneck in AI-assisted engineering shifts from **generation** to **verification** (`Agent = Model + Harness`). Both application code *and* the skills inside `plug-in` itself must pass objective evaluations rather than relying on vibes.

## 1. Tiered Verification Stack (Harness Engineering)

1. **Layer 1 — Deterministic Code Graders (Always First):**
   - Compilers, typecheckers, linters, schema/frontmatter checks, unit/integration tests, diff-scoped mutation tests, and skill line-budget validators.
   - **Read-only test gate:** Agents must never weaken or delete assertions to make a suite green.
2. **Layer 2 — Runtime Verifiers & Honest `UNVERIFIED` Reporting:**
   - Real browser rendering, API contract runs, or fixed benchmark scripts.
   - When a required runtime verifier (e.g., headless browser or GPU) is missing in a sandbox, agents must explicitly emit `UNVERIFIED / UNKNOWN` rather than faking a pass.
3. **Layer 3 — Calibrated LLM-as-Judge (Hamel Husain Pattern):**
   - Always use an **independent** grader agent (never self-grading by the author).
   - Use **binary pass/fail criteria** with an explicit `UNKNOWN` option, requiring cited evidence (`file:line` or command output) *before* emitting the verdict.

## 2. Evaluating & Trimming Fluff From Skills (`skill-creator` + Ablation)

Every token in a `SKILL.md` competes for model attention. Leading teams keep skills sharp using three loops:

1. **Deterministic Repo Evaluator (`eval-skills.mjs`):** Run `node skills/skill-eval/scripts/eval-skills.mjs` to enforce frontmatter integrity, trigger-rich descriptions (`<= 350` chars), **line budgets** (soft warning > 140 lines, hard fail > 220 lines), valid relative links, and valid `evals/evals.json` schemas.
2. **Two-Layer A/B Grading (~80% Machine, ~20% Unbiased Judge):** Every skill carries `evals/evals.json` with machine-executable Layer 1 assertions (`file_exists`, `regex_match`, `regex_forbid`, `command_exit_zero`) plus 1–3 binary Layer 2 semantic criteria. Run `node skills/skill-eval/scripts/grade-output.mjs --skill <name> --case <id> --baseline <dirA> --skilled <dirB>` to score Layer 1 in milliseconds and print the remaining Layer 2 rubric for an independent judge.
3. **Fluff-Trimming Ablations:** Periodically delete or compress sections of `SKILL.md` and re-run the eval suite—if pass rate holds, keep the deletion; if it drops, revert. When a real-world failure occurs, add an eval case *first*, then make the minimal skill edit that fixes it.

## Skills Implementing This Layer

- **`verifier`** ([skills/verifier/SKILL.md](../../skills/verifier/SKILL.md)) — Designing deterministic + runtime + calibrated-judge verifiers for any project.
- **`skill-eval`** ([skills/skill-eval/SKILL.md](../../skills/skill-eval/SKILL.md)) — Evaluating, A/B testing, and trimming fluff from `plug-in` skills.

## See Also

- [Documentation Philosophy](./documentation-philosophy.md)
- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
- [Frontier Research Methodology](./frontier-research-methodology.md)
