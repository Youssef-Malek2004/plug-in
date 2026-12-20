---
name: doc-garden
description: Use when auditing, linting, or refreshing documentation in docs/ to prevent staleness, broken links, orphan pages, or drift between docs and code. Triggers when the user asks to "lint docs", "garden docs", "check for stale docs", or after major refactors.
---

# Doc Garden — Anti-Staleness & Knowledge Graph Maintenance

Keep `docs/` trustworthy for both humans and AI agents. Stale documentation is worse than missing documentation because agents follow outdated rules with full confidence.

## 1. Run Deterministic Linting First

Always run the fast, zero-dependency linter before doing any manual or semantic review:

```bash
node skills/doc-garden/scripts/lint-docs.mjs
```

Pass `--strict` in CI or before a release to fail on staleness warnings as well as structural errors:

```bash
node skills/doc-garden/scripts/lint-docs.mjs --strict
```

What the linter checks deterministically:
- Required YAML frontmatter (`title`, `type`, `status`, `created`, `last_verified`).
- Valid enum values for `type` and `status`, and valid `YYYY-MM-DD` date formats.
- Broken relative Markdown links across all files in `docs/` (including `docs/INDEX.md`).
- Broken paths in `related:` and `supersedes:` frontmatter arrays.
- Non-portable `[[wikilinks]]` outside code blocks.
- Orphan documents (`status: active` files missing from `docs/INDEX.md`).
- Expired `stale_after` dates.
- Git drift: files listed in `applies_to:` committed more recently than `last_verified`.

## 2. Semantic Gardening Pass

For every warning or flagged document (or when doing a scheduled gardening sweep):

1. **Inspect reality:** Read the flagged doc alongside the actual files in `applies_to:` (or the relevant code/skills).
2. **Classify the drift:**
   - **Still accurate:** Bump `last_verified` to today's date (and extend `stale_after` if applicable).
   - **Partially drifted:** Update the stale sections directly, verify cross-links, and bump `last_verified`.
   - **Contradicted or obsolete:** Either replace it with a new doc (recording `supersedes:`) or set `status: archived` and remove it from active sections of `docs/INDEX.md`.
3. **Check for graph gaps:** Look for repeated concepts across writeups that should be cross-linked or extracted into a shared writeup.
4. **Re-run the linter:** Confirm `node skills/doc-garden/scripts/lint-docs.mjs` exits cleanly with `0`.
