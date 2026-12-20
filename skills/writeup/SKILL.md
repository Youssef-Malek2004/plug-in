---
name: writeup
description: Use when distilling research, architectural discussions, trade-off analyses, or evolving methodologies into durable, interlinked Markdown writeups in docs/ that resist staleness. Triggers when the user asks to "write this up", "document this research", "save a writeup", "record an ADR", or capture a non-obvious solution.
---

# Writeup — Living Documentation Skill

Capture durable engineering knowledge as interlinked, frontmatter-backed Markdown documents so future human and agent sessions compound on prior work instead of starting from scratch.

## 1. Choose the Right Document Type

| Type | Folder | Purpose | Mutability |
| :--- | :--- | :--- | :--- |
| `writeup` | `docs/writeups/<slug>.md` | Research synthesis, evolving methodology, mental models, comparative surveys. | **Living** — continuously refactored and updated. |
| `decision` | `docs/decisions/<NNNN>-<slug>.md` | Architectural Decision Record (ADR): context, decision, trade-offs, consequences. | **Append-only** — never silently rewrite; supersede with a new ADR. |
| `solution` | `docs/solutions/<slug>.md` | Non-obvious bug root cause, integration gotcha, or verified workaround. | **Living** — update or archive if the underlying issue is removed. |

## 2. Required YAML Frontmatter

Every document MUST begin with valid YAML frontmatter:

```yaml
---
title: "Concise, Specific Title"
type: writeup            # writeup | decision | solution
status: active           # active | draft | superseded | archived
created: YYYY-MM-DD
last_verified: YYYY-MM-DD
stale_after: YYYY-MM-DD  # Required for active writeups (typically +6 months)
applies_to:              # Optional repo-relative file paths or prefixes; drift trigger
  - skills/example/
supersedes: []           # Relative paths to docs this replaces
related:                 # Relative paths to closely connected docs
  - ./other-writeup.md
---
```

## 3. Authoring Rules

1. **Check before creating:** Read `docs/INDEX.md` first. If a closely related writeup already exists, prefer **updating and refining** it rather than spawning a near-duplicate.
2. **One concept per file in Plain English:** Lead with the conclusion (**BLUF**), use active voice, short sentences, and concrete tables/rules. Cut filler, jargon, and chat recaps (Plain English / GOV.UK / Strunk & White standard).
3. **Standard relative Markdown links only:** Always link other docs with relative paths like `[Documentation Philosophy](./documentation-philosophy.md)` or `[ADR 0001](../decisions/0001-cross-harness-and-doc-layer.md)`. Never use bare `[[wikilinks]]` so links resolve cleanly in GitHub, Cursor, VS Code, T3 Code, and Obsidian.
4. **Cross-link bidirectionally where meaningful:** When adding a new writeup, add a link back from closely related existing writeups (in their `related:` frontmatter or a "See Also" section) so the knowledge graph stays connected.
5. **Handle supersession explicitly:** If a new doc replaces an older one:
   - Add the old doc's relative path to the new doc's `supersedes:` list.
   - Update the old doc's `status` to `superseded` and add a one-line notice at the top linking to the replacement.
6. **Update `docs/INDEX.md`:** Add or update the entry in `docs/INDEX.md` with a one-line summary. No orphan docs.

## 4. Verify Before Finishing

Run the deterministic doc linter and resolve all errors:

```bash
node skills/doc-garden/scripts/lint-docs.mjs
```
