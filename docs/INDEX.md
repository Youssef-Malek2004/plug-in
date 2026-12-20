# plug-in Knowledge Index

Central map of all active writeups, architectural decisions, and compounding solutions. Start here before researching or editing `plug-in`.

## Writeups

### Foundation & Ecosystem
- [Documentation Philosophy](writeups/documentation-philosophy.md) — Anti-staleness living docs, YAML frontmatter schema, `writeup` and `doc-garden` workflows.
- [Prior Art & Agentic Taste Ecosystem](writeups/prior-art-and-ecosystem.md) — Survey of `pstack`, `superpowers`, `mattpocock/skills`, `compound-engineering`, Cursor, and UI skill packs.
- [Cross-Harness Architecture](writeups/cross-harness-architecture.md) — Single-source-of-truth packaging for Claude Code, Cursor, and T3 Code via `agentskills.io`.

### Engineering Taste Pillars
- [UI Craft Methodology](writeups/ui-craft-methodology.md) — Living frontend craft methodology, Surface Archetypes (AWS Cloudscape portals, productivity apps, landings), anti-slop heuristics, and stress-testing.
- [Testing & Mutation Testing Philosophy](writeups/testing-and-mutation.md) — Classical (Detroit) school, Testing Trophy (JS/TS, Python Data/ML, Go), deterministic test-fluff auditor, and diff-scoped mutation testing (Stryker, mutmut, gremlins).
- [Formal Verification & Code Proofs](writeups/formal-verification-and-proofs.md) — Vericoding with Lean 4, Quint/TLA+, Dafny, `z3-solver`, and `fast-check` / `Hypothesis` invariants.
- [Extendable Architecture Philosophy](writeups/extendable-architecture.md) — Deep Modules, Parse Don't Validate, Functional Core / Imperative Shell, and pre-PR `deslop`.
- [Observability, Predictive Capacity & DB/Vector Optimization](writeups/observability-and-performance.md) — OTel + Prometheus RED/USE, Elasticsearch/ClickHouse logs, `k6` 2×/5× saturation testing, N+1 elimination, and `pgvector` HNSW tuning.
- [Security, Threat Modeling & CVE Alerting Craft](writeups/security-and-cve-craft.md) — STRIDE-lite threat modeling, multi-tenant/AI hardening, and OSS package/image CVE & secret scanning (Trivy, Grype/Syft, OSV-Scanner, govulncheck, Semgrep, Gitleaks).
- [Zero-Downtime Migrations & API Contract Craft](writeups/schema-and-api-craft.md) — Expand-and-Contract DB migrations (Squawk, Atlas, Alembic, golang-migrate) and backwards-compatible OpenAPI/webhook contracts (oasdiff, Spectral).
- [Systematic Debugging & Root-Cause Triage](writeups/debugging-craft.md) — Reproduce-first failing tests, `git bisect`/trace isolation, banning shotgun edits, and compounding `docs/solutions/`.
- [Release & Progressive Rollout Craft](writeups/release-and-rollout-craft.md) — Hardened signed containers (Hadolint, Cosign, Syft), OSS feature flags (OpenFeature/Unleash/Flipt), and SLO-gated canary rollouts (Argo Rollouts).
- [Agent Verification & Self-Evolving Skill Evals](writeups/agent-verification-and-evals.md) — Tiered deterministic + calibrated-judge verification, A/B skill evals, and fluff-trimming ablations.
- [Agentic Review Flow & Post-Implementation Test Proposal](writeups/agentic-review-and-flow.md) — Independent behavior/nuance, UX/ROI, and test-proposer reviewers + external webhook integration testing.
- [Work Plane & Multi-Thread Delegation](writeups/work-plane-and-delegation.md) — Feature breakdown, Plane / Beads / Task Master trade-offs, and Main Thread → isolated worktree worker orchestration.
- [Agent Routing Framework](writeups/agent-routing-framework.md) — 3-role model routing (Decider → Executor → Verifier) matching reasoning depth to each stage.
- [Frontier Research Methodology](writeups/frontier-research-methodology.md) — Primary-source SOTA triage, immutable eval harnesses, and `autoresearch`-style git-backed ablation loops.

## Decisions (ADRs)

- [0001 — Cross-Harness Plugin Layout & Living Documentation Layer](decisions/0001-cross-harness-and-doc-layer.md) — Foundational repo structure, skill standard, and anti-staleness doc conventions.

## Solutions

*(No solutions recorded yet. Add non-obvious gotchas and post-mortems under `docs/solutions/` using the `writeup` skill.)*
