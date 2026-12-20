---
name: skill-eval
description: Use when creating, auditing, A/B testing, or trimming fluff from Agent Skills (SKILL.md). Runs deterministic skill hygiene checks, guides with-skill vs baseline A/B evals, and enforces ablation-based fluff trimming so skills stay lean and effective.
---

# Skill Eval — Self-Evolving & Fluff-Free Agent Skills

Every line in a `SKILL.md` competes for context attention. A skill must **prove** it beats a no-skill baseline and stay lean through continuous ablation.

## 1. Run Deterministic Skill Evaluator First

Run the repo-native evaluator on all skills:

```bash
node skills/skill-eval/scripts/eval-skills.mjs
```

Pass `--strict` to fail on line-budget warnings or missing `evals/evals.json` files:

```bash
node skills/skill-eval/scripts/eval-skills.mjs --strict
```

What it enforces deterministically:
- Valid YAML frontmatter (`name`, `description`) with `name` matching the folder name.
- Trigger-rich, concise `description` (`<= 350` chars) so discovery stays cheap.
- **Fluff budget:** Warns above `140` lines and fails above `220` lines per `SKILL.md` (move deep templates/examples into `references/`).
- Valid relative links to bundled `references/` and `scripts/` files.
- Valid schema for every `evals/evals.json` file (`id`, `prompt`, `deterministic_checks`, `rubric`).

## 2. Two-Layer A/B Grading (~80% Machine, ~20% Unbiased Judge)

For any new or materially edited skill:

1. **Author 2–5 realistic eval cases** in `skills/<name>/evals/evals.json`:
   - `deterministic_checks` (~80% — Layer 1 machine assertions): declarative objects using `file_exists`, `regex_match`, `regex_forbid`, or `command_exit_zero`.
   - `rubric` (~20% — Layer 2 unbiased judge): 1–3 binary (`PASS | FAIL | UNKNOWN`) semantic criteria that cannot be checked by regex/CLI.
2. **Run parallel A/B trials:** Execute the exact same prompts in two fresh subagents—one **Baseline** (no skill) and one **With-Skill**.
3. **Grade Layer 1 deterministically, then Layer 2 with an independent judge:**
   ```bash
   node skills/skill-eval/scripts/grade-output.mjs \
     --skill <name> --case <case-id> --baseline <dirA> --skilled <dirB>
   ```
   Pass the remaining Layer 2 rubric (plus both outputs, blinded if possible) to a fresh judge agent that cites evidence *before* emitting `PASS | FAIL | UNKNOWN`.
4. **Ship only proven wins:** If `With-Skill` does not meaningfully beat `Baseline`, revise concrete rules or delete redundant prose.

## 3. Fluff-Trimming Ablation Loop

Periodically (or whenever a skill exceeds 120 lines):

1. Pick the least specific paragraph or rule in `SKILL.md`.
2. Delete or compress it by 30–50%.
3. Re-run the skill's A/B eval cases.
4. **Keep the deletion** if pass rate holds; **revert** if pass rate drops.
5. Whenever a real session reveals a skill miss, add a new case to `evals/evals.json` *first*, then make the smallest edit to `SKILL.md` that turns it green.
