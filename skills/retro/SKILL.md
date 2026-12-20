---
name: retro
description: Use when a user corrects agent taste, an agent makes a recurring mistake, or a session uncovers a reusable lesson. Closes the self-evolution loop by adding an eval case first, updating the minimal skill/doc/linter guardrail, trimming fluff, and verifying all gates pass.
---

# Retro — Closed-Loop Self-Evolution for Skills & Docs

Never fix a recurring agent mistake only in chat. Turn every correction or taste refinement into a permanent, verified improvement to `plug-in` (or the active repo).

## 1. Classify the Lesson

Choose the highest-leverage layer (prefer deterministic checks over prose):

1. **Deterministic Linter / Test** — Can a script, regex, type rule, or unit test catch this automatically? Add the deterministic check first.
2. **Skill Rule (`skills/<name>/SKILL.md`)** — Is it a procedural or taste rule (e.g., banned UI pattern, testing constraint, workflow gate)?
3. **Compounding Solution (`docs/solutions/<slug>.md`)** — Is it a non-obvious gotcha or root cause worth preserving for future sessions?

## 2. Eval-First Update Loop

1. **Add the eval case first:** Encode the missed behavior or taste rule into `skills/<name>/evals/evals.json` (`deterministic_checks` and/or binary `rubric`) before editing the skill prose.
2. **Apply the minimal edit:** Update `skills/<name>/SKILL.md` (and its linked writeup in `docs/writeups/` if applicable) using concrete, imperative rules. Never append redundant paragraphs.
3. **Trim fluff if near budget:** If `SKILL.md` approaches or exceeds 140 lines, compress weaker prose or move templates into `references/` so total context stays lean.
4. **Sync `last_verified`:** Bump `last_verified` on any writeup whose `applies_to` skill changed and was verified.

## 3. Mandatory Verification Gate

Run both strict verifiers before concluding and fix every error or warning:

```bash
node skills/doc-garden/scripts/lint-docs.mjs --strict
node skills/skill-eval/scripts/eval-skills.mjs --strict
```
