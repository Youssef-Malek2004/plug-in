---
title: "0001: Cross-Harness Plugin Layout & Living Documentation Layer"
type: decision
status: active
created: 2026-12-20
last_verified: 2026-12-20
applies_to:
  - AGENTS.md
  - .claude-plugin/plugin.json
  - .cursor-plugin/marketplace.json
  - skills/
  - docs/
supersedes: []
related:
  - ../writeups/cross-harness-architecture.md
  - ../writeups/documentation-philosophy.md
---

# 0001: Cross-Harness Plugin Layout & Living Documentation Layer

## Context

`plug-in` encodes personal software engineering taste, workflows, and research so it can be plugged into **Claude Code**, **Cursor**, and **T3 Code** (which orchestrates Claude Code, Codex, Antigravity, Cursor, and other CLIs). Maintaining separate instruction files per harness guarantees drift. Similarly, storing research only in chat transcripts or flat notes guarantees knowledge decay.

## Decision

1. **Single source of truth for skills:** Author all procedural skills once under `skills/<name>/SKILL.md` following the open `agentskills.io` standard.
2. **Dual root manifests:** Ship `.claude-plugin/plugin.json` (Claude Code) and `.cursor-plugin/marketplace.json` (Cursor) pointing to `./skills`, while keeping `skills/` compatible with `npx skills` for global/project installation across T3 Code harnesses.
3. **Thin routing entrypoint:** Keep `AGENTS.md` under ~100 lines as a map to `docs/INDEX.md` and `skills/`, with `CLAUDE.md` forwarding via `@AGENTS.md`.
4. **Anti-staleness documentation layer:** Separate `docs/writeups/` (living research), `docs/decisions/` (append-only ADRs), and `docs/solutions/` (compounding gotchas), enforce required YAML frontmatter and relative Markdown links via `skills/doc-garden/scripts/lint-docs.mjs`, and pair it with the `writeup` and `doc-garden` skills.

## Consequences

- **Positive:** One edit to a skill propagates to Claude Code, Cursor, and T3 Code. Documentation drift is caught deterministically before it misleads agents.
- **Trade-off:** Harness-specific hooks (if added later) will require thin adapter configs per harness rather than living purely inside `SKILL.md`.
- **Reversibility:** High — everything is plain Markdown, JSON manifests, and a zero-dependency Node script.
