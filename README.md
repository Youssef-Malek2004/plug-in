<p align="center">
  <img src="assets/banner.svg" alt="plug-in — Portable Software Engineering Taste for AI Coding Agents" width="100%">
</p>

# plug-in

**One portable plugin that gives any AI coding agent your software engineering standards.**

Author each skill once in `skills/<name>/SKILL.md` (the open [`agentskills.io`](https://agentskills.io) standard). Plug it into **Claude Code**, **Cursor**, and **T3 Code** with zero duplicate copies.

<p align="center">
  <img src="assets/lifecycle.svg" alt="End-to-end engineering and self-evolution loop" width="100%">
</p>

## Why This Exists

- **No AI slop:** Bans brittle mock-heavy unit tests, shallow wrapper sprawl, generic UI templates, and shotgun debugging.
- **One source of truth:** Skills load on demand (progressive disclosure), while `AGENTS.md` stays under 100 lines.
- **Self-evolving by design:** Every skill carries two-layer evals (~80% deterministic machine checks + ~20% unbiased judge rubric), stays under a strict line budget, and runs through CI gates.
- **Plain English everywhere:** Docs, writeups, and agent responses follow Plain English (BLUF — conclusion first, active voice, short sentences, no filler).

## Install

```bash
# Universal install (Claude Code, Cursor, Codex, T3 Code harnesses)
npx skills add Youssef-Malek2004/plug-in -g
```

- **Claude Code:** `/plugin marketplace add Youssef-Malek2004/plug-in` then `/plugin install plug-in`
- **Cursor:** Load via `.cursor-plugin/marketplace.json` or `npx skills` into `~/.cursor/skills`

## Skills Included (22)

| Area | Skills | What They Enforce |
| :--- | :--- | :--- |
| **Plan & Orchestrate** | `grill-me`, `work-plane`, `agent-routing`, `frontier-research` | Pre-build interrogation, Plane/Beads/Task Master DAG + isolated worktrees, Decider→Executor→Verifier model tier routing, SOTA baselines & `autoresearch` ablation loops. |
| **Architecture & UI** | `architecture-craft`, `ui-craft`, `ui-audit`, `break-ui` | Deep Modules, Parse Don't Validate, Functional Core / Imperative Shell, `deslop`, Surface-aware `DESIGN.md` (AWS Cloudscape portals to landings), 7-axis UI stress-testing. |
| **Testing & Proofs** | `testing-craft`, `mutation-test`, `formal-verify`, `verifier` | Classical-school behavioral tests (JS/TS, Python Data/ML, Go) + `lint-tests.mjs`, diff-scoped mutation testing (Stryker, mutmut, gremlins), Lean 4 / Quint / Z3 / `fast-check` proofs. |
| **Production & Ops** | `observability-perf`, `security-craft`, `schema-api-craft`, `debug-craft`, `release-craft` | OTel/Prometheus/Elasticsearch, `k6` 2× capacity, N+1 & `pgvector` HNSW, Trivy/Grype/OSV-Scanner/Semgrep/Gitleaks CVEs, Expand-and-Contract migrations (Squawk/oasdiff), reproduce-first debugging, signed canary rollouts. |
| **Review & Self-Evolution** | `agentic-review`, `writeup`, `doc-garden`, `skill-eval`, `retro` | Multi-agent behavior/UX/test & webhook review, anti-staleness linked docs (`lint-docs.mjs`), two-layer skill grading (`grade-output.mjs`), and eval-first taste updates. |

Start at [`AGENTS.md`](AGENTS.md) or browse the full linked knowledge graph in [`docs/INDEX.md`](docs/INDEX.md).

## Verification Gates

Run these locally (also enforced in [`.github/workflows/verify.yml`](.github/workflows/verify.yml)):

```bash
# 1. Verify docs frontmatter, relative links, orphans, and git drift
node skills/doc-garden/scripts/lint-docs.mjs --strict

# 2. Verify all 22 skills (frontmatter, fluff budgets, manifest version sync, 100% eval coverage)
node skills/skill-eval/scripts/eval-skills.mjs --strict

# 3. Grade a skill output (Layer 1 machine checks + Layer 2 unbiased judge rubric)
node skills/skill-eval/scripts/grade-output.mjs --skill <name> --case <case-id> --dir <output-dir>

# 4. Audit JS/TS, Python, or Go test files for mock-heavy or weak-assertion fluff
node skills/testing-craft/scripts/lint-tests.mjs --dir <test-dir> --strict
```

## Versioning

This repo uses **Semantic Versioning (`MAJOR.MINOR.PATCH`)**, **Keep a Changelog** ([`CHANGELOG.md`](CHANGELOG.md)), and **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`):

- Keep `.claude-plugin/plugin.json` and `.cursor-plugin/marketplace.json` on the exact same version (checked automatically by `eval-skills.mjs --strict`).
- Tag every release with an annotated tag: `git tag -a v0.1.0 -m "v0.1.0"`.
