---
title: "Prior Art & Agentic Taste Ecosystem"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
supersedes: []
related:
  - ./cross-harness-architecture.md
  - ./ui-craft-methodology.md
  - ./documentation-philosophy.md
---

# Prior Art & Agentic Taste Ecosystem

A survey of high-signal repositories, plugins, and community hubs where engineers encode personal software engineering taste for AI coding agents.

## Engineering Discipline & Workflow Plugins

| Project | Author | Core Idea & Patterns Worth Adopting |
| :--- | :--- | :--- |
| **`cursor/plugins` → `pstack`** (plus Claude ports `PickleBoxer/pstack`, `ericlitman/open-pstack`) | Lauren Tan (`@poteto`) | Splits taste into **Skills** (how), **Playbooks** (end-to-end task flows), and **Principles** (*Attack the Premise*, *Prove It Works*). Features `poteto-mode` (evidence-backed completion) and `deslop` (removes defensive try/catch bloat, redundant abstractions, and AI prose slop before PRs). |
| **`obra/superpowers`** | Jesse Vincent | Socratic requirements elicitation before touching code, strict Red/Green TDD, YAGNI/DRY discipline, and subagent verification loops. |
| **`mattpocock/skills`** | Matt Pocock | Structured lifecycle (`grill-me` → spec → tickets → isolated worktrees), **dual-axis code review** (reviewing spec compliance separately from repo/taste standards), and `retro` (converting repeated agent mistakes into deterministic linters/checks). |
| **`EveryInc/compound-engineering-plugin`** | Every.to | Cross-harness `plan → work → review → compound` loop (~80% planning/review, 20% execution). Automatically writes session learnings into `docs/solutions/`. |

## Cursor Community Sharing Ecosystem

- **`cursor.directory`** & `awesome-cursorrules`: Community hubs for browsing and copying stack-specific rules.
- **`.cursor/rules/*.mdc`**: Replaced monolithic `.cursorrules` with glob-scoped, YAML-frontmatter Markdown rules that only activate when matching files are open.
- **`.cursor-plugin/marketplace.json`**: Newer bundle format for distributing multi-skill plugins (like `pstack`) natively inside Cursor alongside Claude Code manifests.

## Frontend & UI Craft Skill Packs

| Project | Author | Core Idea & Patterns Worth Adopting |
| :--- | :--- | :--- |
| **`pbakaus/impeccable`** | Paul Bakaus | Design vocabulary & targeted refinement commands (`polish`, `bolder`, `quieter`, `typeset`, `distill`, `audit`) plus a deterministic **AI-slop anti-pattern scanner**. |
| **`emilkowalski/skills`** | Emil Kowalski | High-craft interface & motion skills (`emil-design-eng`, `animate`, `review-animations`, `animation-vocabulary`) and **`break-ui`** (stress-testing layouts with worst-case data). |
| **`vercel-labs/agent-skills`** | Vercel Labs | `web-design-guidelines` skill auditing contrast, 8pt spacing, typography, touch targets, and accessibility with terse `file:line` fixes. Also maintains the `npx skills` CLI. |
| **`anthropics/claude-plugins-official`** | Anthropic | Official `frontend-design` skill pushing distinctive visual identities (intentional typography, OKLCH palettes, clear hierarchy) over generic templates. |

## Key Takeaways for `plug-in`

1. **Separate concerns cleanly:** Principles (taste), Playbooks (end-to-end flows), Skills (focused procedures), and Deterministic Linters (hard enforcement).
2. **Keep `deslop` and `retro` in the loop:** Cleaning AI-shaped bloat (`deslop`) and turning recurring agent failures into deterministic checks (`retro`) yields far higher reliability than adding more prompt paragraphs.
3. **Avoid instruction bloat:** Progressive disclosure (`SKILL.md` loaded on demand + thin `AGENTS.md`) beats stuffing every preference into global context.

## See Also

- [Cross-Harness Architecture](./cross-harness-architecture.md)
- [Documentation Philosophy](./documentation-philosophy.md)
- [UI Craft Methodology](./ui-craft-methodology.md)
