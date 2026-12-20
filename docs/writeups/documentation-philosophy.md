---
title: "Documentation Philosophy & Anti-Staleness Layer"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/writeup/
  - skills/doc-garden/
  - docs/INDEX.md
supersedes: []
related:
  - ./cross-harness-architecture.md
  - ./prior-art-and-ecosystem.md
  - ../decisions/0001-cross-harness-and-doc-layer.md
---

# Documentation Philosophy & Anti-Staleness Layer

## Why Stale Docs Are Worse for AI Agents Than for Humans

Humans skim outdated docs with skepticism and double-check the code. AI coding agents treat repository Markdown as ground truth: when a doc contradicts reality, agents follow the obsolete spec with full confidence, waste tokens reconciling contradictions, and introduce regressions.

Preventing staleness is therefore **infrastructure**, not an editorial chore.

## Four Converging Patterns

1. **LLM Wiki (Karpathy):** Separate immutable raw sources from an LLM-maintained, densely interlinked Markdown graph (`wiki/`). Pair ingestion with a periodic **Lint** operation that finds orphans, broken links, and contradictory claims.
2. **Harness Engineering (OpenAI):** Never build a monolithic `AGENTS.md`. Keep `AGENTS.md` as a ~100-line routing map pointing into `docs/`, and run recurring **doc-gardening** sweeps that verify docs against live code.
3. **Compound Engineering (Every):** Capture hard-won insights and solved bugs in structured Markdown (`docs/solutions/`) with YAML frontmatter so every session compounds institutional knowledge.
4. **Diátaxis + ADRs + Evergreen Notes:**
   - **Evergreen Writeups (`docs/writeups/`)**: Living, refactored syntheses of research and evolving methodologies.
   - **ADRs (`docs/decisions/`)**: Short, append-only records of *why* a structural choice was made; replaced via `supersedes:` rather than silent rewrites.
   - **Solutions (`docs/solutions/`)**: Concrete root causes and non-obvious gotchas.
   - **Skills (`skills/`)**: Concise, task-oriented procedures (never bloated essays).

## Anti-Staleness Mechanics in `plug-in`

1. **Plain English Standard (BLUF, No Fluff):** Follow Plain English (ISO 24495-1 / GOV.UK / Strunk & White): lead with the answer, write in active voice, keep sentences short, and prefer concrete tables and commands over prose filler.
2. **Machine-Readable Frontmatter:** Every doc declares `title`, `type`, `status`, `created`, `last_verified`, optional `stale_after`, `applies_to` (file paths/prefixes), `supersedes`, and `related`.
2. **Portable Relative Markdown Links:** Use standard relative links (`./other.md`, `../decisions/0001-....md`) instead of bare `[[wikilinks]]` so navigation works identically across GitHub, Cursor, VS Code, T3 Code, and Obsidian.
3. **Hard Deterministic Linting (`lint-docs.mjs`):** Run `node skills/doc-garden/scripts/lint-docs.mjs` to catch:
   - Missing or invalid frontmatter fields/dates.
   - Broken relative links in body text or frontmatter (`related`, `supersedes`).
   - Orphan `active` docs not listed in `docs/INDEX.md`.
   - Expired `stale_after` dates.
   - **Git drift:** files listed in `applies_to` committed more recently than `last_verified`.
4. **Paired Skills:**
   - `writeup` ([SKILL.md](../../skills/writeup/SKILL.md)) creates/updates writeups, maintains cross-links, and updates `docs/INDEX.md`.
   - `doc-garden` ([SKILL.md](../../skills/doc-garden/SKILL.md)) runs deterministic linting first, then performs a targeted semantic check on any flagged docs.

## See Also

- [Cross-Harness Architecture](./cross-harness-architecture.md)
- [Prior Art & Agentic Taste Ecosystem](./prior-art-and-ecosystem.md)
- [ADR 0001: Cross-Harness Plugin Layout & Living Documentation Layer](../decisions/0001-cross-harness-and-doc-layer.md)
