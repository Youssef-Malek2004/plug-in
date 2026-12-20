# plug-in — Agent Routing Map

This repository is a portable, cross-harness plugin (`Claude Code`, `Cursor`, `T3 Code` / `agentskills.io`) encoding personal software engineering taste, workflows, and living documentation practices.

Keep this file concise (~100 lines max). Deep knowledge belongs in `docs/` and `skills/`.

## Where Things Live

- **Knowledge Index:** [docs/INDEX.md](docs/INDEX.md) — start here before researching or making structural changes.
- **Writeups:** `docs/writeups/` — evolving, linked research syntheses and methodology guides.
- **Decisions (ADRs):** `docs/decisions/` — append-only records of architectural choices and trade-offs.
- **Solutions:** `docs/solutions/` — compounding gotchas and non-obvious problem resolutions.
- **Skills:** `skills/<name>/SKILL.md` — harness-neutral procedural skills following the `agentskills.io` standard.
- **Plugin Manifests:** `.claude-plugin/plugin.json` (Claude Code) and `.cursor-plugin/marketplace.json` (Cursor).

## Active Skills

| Skill | When to Use |
| :--- | :--- |
| `writeup` ([skills/writeup/SKILL.md](skills/writeup/SKILL.md)) | Turning research, architectural exploration, or evolving methodology into a linked, anti-staleness `.md` writeup. |
| `doc-garden` ([skills/doc-garden/SKILL.md](skills/doc-garden/SKILL.md)) | Auditing `docs/` for broken links, orphan pages, missing frontmatter, or drift against the codebase. |
| `grill-me` ([skills/grill-me/SKILL.md](skills/grill-me/SKILL.md)) | Focused pre-build interrogation to lock invariants, edge cases, failure modes, and scope before coding. |
| `work-plane` ([skills/work-plane/SKILL.md](skills/work-plane/SKILL.md)) | Breaking features into dependency-aware tasks (Plane/Beads/Task Master) and delegating to isolated worktree threads. |
| `agent-routing` ([skills/agent-routing/SKILL.md](skills/agent-routing/SKILL.md)) | 3-role model routing (Decider → Executor → Verifier: Neon/Opus Medium for thinking & verifying; Opus/Neon Low or Helium Medium for execution). |
| `architecture-craft` ([skills/architecture-craft/SKILL.md](skills/architecture-craft/SKILL.md)) | Deep Modules, Parse Don't Validate, Functional Core / Imperative Shell, and pre-PR `deslop` cleanup. |
| `ui-craft` ([skills/ui-craft/SKILL.md](skills/ui-craft/SKILL.md)) | Surface-aware React/Tailwind/Radix UIs (`DESIGN.md`, AWS Cloudscape portals, prototyping, browser verification). |
| `ui-audit` ([skills/ui-audit/SKILL.md](skills/ui-audit/SKILL.md)) | Auditing UI code for AI slop, banned nav strips, dropdowns, token drift, motion, and WCAG/Radix a11y. |
| `break-ui` ([skills/break-ui/SKILL.md](skills/break-ui/SKILL.md)) | Stress-testing UI across empty, loading, error, overflow, extreme data, mobile, and keyboard states. |
| `testing-craft` ([skills/testing-craft/SKILL.md](skills/testing-craft/SKILL.md)) | Classical-school behavioral tests (JS/TS, Python Data/ML, Go) + multi-language test-fluff auditor. |
| `mutation-test` ([skills/mutation-test/SKILL.md](skills/mutation-test/SKILL.md)) | Diff-scoped incremental mutation testing (Stryker, mutmut, gremlins) and surviving-mutant triage. |
| `formal-verify` ([skills/formal-verify/SKILL.md](skills/formal-verify/SKILL.md)) | Machine-checked code proofs and model checking (Lean 4, Quint/TLA+, Dafny, `z3-solver`, `fast-check`). |
| `observability-perf` ([skills/observability-perf/SKILL.md](skills/observability-perf/SKILL.md)) | OTel/Prometheus/Elasticsearch telemetry, `k6` predictive 2× load tests, N+1 elimination, and `pgvector` HNSW tuning. |
| `security-craft` ([skills/security-craft/SKILL.md](skills/security-craft/SKILL.md)) | Threat modeling, multi-tenant/AI hardening, and OSS package/image CVE & secret scanning (Trivy, Grype, OSV-Scanner, Semgrep, Gitleaks). |
| `schema-api-craft` ([skills/schema-api-craft/SKILL.md](skills/schema-api-craft/SKILL.md)) | Zero-downtime Expand-and-Contract DB migrations (Squawk, Atlas) and backwards-compatible API/webhook contracts (oasdiff, Spectral). |
| `debug-craft` ([skills/debug-craft/SKILL.md](skills/debug-craft/SKILL.md)) | Reproduce-first debugging, `git bisect`/trace root-cause isolation, banning shotgun edits, and `docs/solutions/` post-mortems. |
| `release-craft` ([skills/release-craft/SKILL.md](skills/release-craft/SKILL.md)) | Hardened signed containers (Hadolint, Cosign, Syft), OpenFeature/Unleash/Flipt flags, and SLO-gated canary rollouts. |
| `agentic-review` ([skills/agentic-review/SKILL.md](skills/agentic-review/SKILL.md)) | Independent post-implementation reviewers (behavior/nuance, UX/ROI, test & webhook proposer). |
| `verifier` ([skills/verifier/SKILL.md](skills/verifier/SKILL.md)) | Designing multi-layer deterministic + runtime + calibrated LLM-as-judge verifiers for agentic workflows. |
| `skill-eval` ([skills/skill-eval/SKILL.md](skills/skill-eval/SKILL.md)) | Deterministic skill evaluator, two-layer A/B grading (`grade-output.mjs`), and fluff-trimming ablations. |
| `retro` ([skills/retro/SKILL.md](skills/retro/SKILL.md)) | Closing the self-evolution loop: turning user corrections or misses into eval cases and minimal skill updates. |
| `frontier-research` ([skills/frontier-research/SKILL.md](skills/frontier-research/SKILL.md)) | Primary-source SOTA triage, reproducible baselines, immutable eval harnesses, and git-backed ablation loops. |

## Non-Negotiable Conventions

1. **One Source of Truth:** Author skills once in `skills/<name>/SKILL.md`. Never duplicate skill prose into harness-specific folders.
2. **Living Docs Over Stale Prose:** Every file in `docs/writeups/`, `docs/decisions/`, and `docs/solutions/` must carry valid YAML frontmatter (`title`, `type`, `status`, `created`, `last_verified`), use standard relative Markdown links (never bare `[[wikilinks]]`), and be listed in `docs/INDEX.md`.
3. **Self-Evolving Guardrails:** Every skill in `skills/` must carry `evals/evals.json`, stay within the fluff/line budget, and pass `node skills/doc-garden/scripts/lint-docs.mjs --strict` and `node skills/skill-eval/scripts/eval-skills.mjs --strict` before finishing.
4. **Plain English (BLUF, No Fluff):** Write all docs, skills, and replies in **Plain English** (ISO 24495-1 / GOV.UK / Strunk & White): lead with the conclusion (BLUF), use active voice, short sentences, everyday concrete words, and verifiable checks. Cut filler, corporate jargon, and redundant wrappers.
