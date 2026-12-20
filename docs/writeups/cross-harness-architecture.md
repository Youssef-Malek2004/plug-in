---
title: "Cross-Harness Architecture (Claude Code, Cursor, T3 Code)"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - .claude-plugin/plugin.json
  - .cursor-plugin/marketplace.json
  - AGENTS.md
  - skills/
supersedes: []
related:
  - ./documentation-philosophy.md
  - ./prior-art-and-ecosystem.md
  - ../decisions/0001-cross-harness-and-doc-layer.md
---

# Cross-Harness Architecture (Claude Code, Cursor, T3 Code)

How `plug-in` maintains **one single source of truth** that installs and runs cleanly across **Claude Code**, **Cursor**, and **T3 Code**.

## The Converged Standard: `agentskills.io` (`SKILL.md`)

All target harnesses converge on the open `SKILL.md` format:

```text
skills/<skill-name>/
├── SKILL.md          # YAML frontmatter (name, description) + concise procedural body
├── scripts/          # Optional deterministic scripts (linters, validators, mutators)
└── references/       # Optional deep reference material loaded only when needed
```

**Progressive disclosure** keeps context lean:
1. **Discovery:** Harnesses read only `name` + `description` at session startup.
2. **Activation:** Full `SKILL.md` loads only when triggered by intent or slash command.
3. **Execution:** Bundled `scripts/` and `references/` are read/run only during execution.

## Target Harness Matrix

| Harness | Discovery / Install Path | Manifest / Config | Notes |
| :--- | :--- | :--- | :--- |
| **Claude Code** | `.claude/skills/`, `~/.claude/skills/`, or `/plugin install` | `.claude-plugin/plugin.json` | Reads `CLAUDE.md` (forwarded via `@AGENTS.md`) and auto-discovers `skills/`. |
| **Cursor** | `.cursor/skills/`, `~/.cursor/skills/`, or plugin marketplace | `.cursor-plugin/marketplace.json` | Reads `.cursor-plugin/marketplace.json` first; supports `.cursor/rules/*.mdc` for glob-scoped rules. |
| **T3 Code** | Wraps local CLIs (Claude Code, Codex, Antigravity, Cursor, OpenCode) | `AGENTS.md` + `.agents/skills/` or provider global skill dirs | Installing via `npx skills` syncs/symlinks `skills/` across every wrapped CLI automatically. |

## Recommended Packaging Layout

```text
plug-in/
├── AGENTS.md                         # ~100-line routing map
├── CLAUDE.md                         # `@AGENTS.md` pointer
├── .claude-plugin/plugin.json        # Claude Code manifest
├── .cursor-plugin/marketplace.json   # Cursor plugin manifest
├── skills/*/SKILL.md                 # Single source of truth for all skills
└── docs/                             # Living writeups, ADRs, solutions
```

## Distribution Patterns

- **Native plugin install:** Claude Code (`/plugin marketplace add ...`) and Cursor marketplace read the root manifests directly.
- **Universal CLI (`npx skills`):** Works across Claude Code, Cursor, Codex, and T3 Code environments (`npx skills add <owner>/plug-in -g` for global availability across all repos).
- **Deterministic scripts stay zero-dependency:** Prefer plain Node ESM (`.mjs`) or POSIX shell in `skills/*/scripts/` so skills work out-of-the-box in any repo without an `npm install` step.

## See Also

- [Documentation Philosophy](./documentation-philosophy.md)
- [Prior Art & Agentic Taste Ecosystem](./prior-art-and-ecosystem.md)
- [ADR 0001: Cross-Harness Plugin Layout & Living Documentation Layer](../decisions/0001-cross-harness-and-doc-layer.md)
