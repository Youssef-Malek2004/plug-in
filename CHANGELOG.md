# Changelog

All notable changes to `plug-in` are documented here.

This project follows [Semantic Versioning 2.0.0](https://semver.org/) (`MAJOR.MINOR.PATCH`), [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and [Conventional Commits](https://www.conventionalcommits.org/).

- **MAJOR** (`1.0.0`+): Breaking changes to skill contracts, manifest layout, or eval schemas.
- **MINOR** (`0.x.0`): New skills, writeups, or backwards-compatible evaluator features.
- **PATCH** (`0.1.x`): Bug fixes, fluff trimming, and taste refinements (`retro`).

## [Unreleased]

## [0.2.0] - 2026-12-20

### Added
- **`agent-routing` skill** (`skills/agent-routing/`) and linked writeup (`docs/writeups/agent-routing-framework.md`): 3-role model-routed framework separating **Decider/Thinker** (`Neon/Opus Medium`), **Executor** (`Opus/Neon Low` or `Helium Medium`), and independent **Verifier** (`Neon/Opus Medium`) with self-contained briefs and a 2-loop escalation cap.

## [0.1.0] - 2026-12-20

### Added
- Cross-harness plugin manifests (`.claude-plugin/plugin.json`, `.cursor-plugin/marketplace.json`) and thin routing map (`AGENTS.md`, `CLAUDE.md`).
- **Living Documentation Layer:** `writeup` and `doc-garden` skills, zero-dependency `lint-docs.mjs`, YAML frontmatter anti-staleness schema, Plain English (BLUF) writing standard, and 17 linked writeups/ADRs under `docs/`.
- **UI Craft Suite:** `ui-craft` (Surface Archetypes including AWS Cloudscape portals, `DESIGN.md` template, multi-variant prototyping), `ui-audit`, and `break-ui`.
- **Testing & Proofs Capstone:** `testing-craft` (JS/TS, Python Data/ML, Go + multi-language `lint-tests.mjs` test-fluff auditor), `mutation-test` (Stryker, mutmut, gremlins), and `formal-verify` (Lean 4, Quint/TLA+, Dafny, `z3-solver`, `fast-check`).
- **Production & Systems Pillars:** `observability-perf` (OTel, Prometheus, Elasticsearch/ClickHouse, `k6` 2× load tests, N+1, `pgvector` HNSW), `security-craft` (STRIDE-lite, Trivy, Grype/Syft, OSV-Scanner, `govulncheck`, Semgrep, Gitleaks), `schema-api-craft` (Expand-and-Contract, Squawk, oasdiff, Spectral), `debug-craft`, and `release-craft` (Hadolint, Cosign, OpenFeature/Unleash/Flipt, Argo Rollouts).
- **Agentic Workflow & Self-Evolution:** `grill-me`, `work-plane` (Plane/Beads/Task Master + isolated worktrees), `architecture-craft` (Deep Modules, Parse Don't Validate, Functional Core / Imperative Shell, `deslop`), `agentic-review`, `verifier`, `skill-eval` (`eval-skills.mjs` + two-layer `grade-output.mjs`), `retro`, `frontier-research`, and GitHub Actions CI gate (`.github/workflows/verify.yml`).
