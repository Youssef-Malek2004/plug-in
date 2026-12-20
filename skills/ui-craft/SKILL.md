---
name: ui-craft
description: Use when designing, building, or refactoring React / Next.js / Tailwind / Radix / shadcn/ui interfaces. Establishes DESIGN.md tokens by surface archetype (operational portal, productivity app, marketing/landing), guides multi-variant prototyping, enforces craft/motion rules, and requires browser verification.
---

# UI Craft — Surface-Aware Frontend Engineering

Build interfaces whose visual language matches the **job of the product surface**, grounded in explicit design tokens and verified in a real browser.

## 1. Establish `DESIGN.md` First

Before building new screens or a design system, check whether the project has a `DESIGN.md` at the repo root (or `docs/DESIGN.md`).

- **If missing:** Bootstrap one using [references/design-md-template.md](references/design-md-template.md) and confirm the **Surface Archetype** with the user.
- **If present:** Read it and treat its tokens, density, typography, and component rules as hard constraints. Never invent ad-hoc colors, spacing, or radii outside the system.

### Surface Archetypes (Match Taste to the Task)

| Archetype | Reference Feel | Priorities | Avoid |
| :--- | :--- | :--- | :--- |
| **Operational Portal / Console** | AWS Cloudscape / AWS Console, Cloudflare | Crisp white panels on a cool neutral canvas (`#f2f3f3`), dark slate global top bar (`#0f141a`), **AWS-style top global search menu** (opens on click/`/` with Recently Visited, Important Settings, and Services), lean sidebar reserved for distinct top-level experiences (e.g., API Keys, Platform, Services — never sub-filters), custom-styled Radix dropdowns, clean humanist/geometric sans (`IBM Plex Sans` / `Inter` / `Open Sans`), restrained primary blue (`#0972d3`), high-density tables, unmistakable destructive actions. | **Left-edge colored accent strips on active nav items** (especially on rounded pills), raw unstyled native `<select>` dropdowns, bloated sidebars full of table sub-filters, flashy gradients, noisy pastel badge soup, generic system fonts. |
| **Productivity / Workspace App** | Linear, Vercel, Raycast | Crisp hierarchy, restrained color, keyboard-first flows, snappy tactile micro-interactions, subtle layered shadows. | Visual clutter, heavy borders, sluggish spring animations that block input. |
| **Marketing / Landing Page** | Modern flagship product sites | Expressive typography, bold visual contrast, purposeful storytelling motion, memorable focal points. | Generic AI purple-to-blue gradients, cookie-cutter 3-card icon grids, stock-feeling filler copy. |

## 2. Multi-Variant Prototyping (For Novel UI)

When designing a **new, high-visibility, or ambiguous UI component or layout** (e.g., a new navigation shell, pricing layout, dashboard header, or core workflow widget):

1. Build **2–3 genuinely distinct structural directions** (not just color swaps) behind a temporary dev-only variant switcher or isolated route/story.
2. Keep each variant clean and interactive enough to feel real.
3. Let the user compare them side-by-side in the browser, pick a winner (or combine traits), and **delete the unused variants** before finishing.

Skip prototyping for routine CRUD screens or components that already follow established `DESIGN.md` patterns.

## 3. React / Tailwind / Radix Craft Rules

- **Primitives & Accessibility:** Build interactive controls (dialogs, popovers, dropdowns, tabs, comboboxes) on **Radix UI / shadcn/ui** primitives rather than hand-rolling focus traps, portals, or keyboard roving tabindex.
- **Layout & Rhythm:** Follow a consistent spacing scale (4px/8px rhythm). Align baselines optically. Use `tabular-nums` for live counters, metrics, table numbers, and timestamps.
- **Elevation & Surfaces:** Prefer subtle, layered shadows or hairline low-opacity borders over harsh solid outlines. Never nest cards inside cards inside cards.
- **Purposeful Motion:**
  - `ease-out` for entering elements, `ease-in` for exiting, spring physics for interactive/interruptible gestures.
  - Keep UI feedback transitions fast (120–220ms). Always respect `prefers-reduced-motion`.
  - Never animate layout properties (`width`, `height`, `top`, `left`) when `transform` / `opacity` works.
- **Explicit State Modeling:** Model UI states as discriminated unions (`idle | loading | error | empty | ready`) rather than tangled boolean flags (`isLoading && !isError && data?.length === 0`).

## 4. Critique Vocabulary for Iteration

When refining a screen, work along specific axes rather than vague "make it look better" rewrites:
- **Distill:** Cut redundant labels, wrappers, borders, and chrome.
- **Typeset:** Fix scale contrast, line-height, measure (`max-w-prose`), and weight hierarchy.
- **Quieter / Bolder:** Dial back competing accents or sharpen the single primary focal point.
- **Tighten / Breathe:** Adjust density to match the Surface Archetype.

## 5. Mandatory Verification Before Finishing

Never declare UI work complete from code inspection alone:

1. **Stress-test states:** Run the `break-ui` skill checklist (empty, loading, error, overflow, mobile).
2. **Audit craft & accessibility:** Run the `ui-audit` skill on modified files.
3. **Real browser verification:** Inspect the rendered result in a real browser (desktop and mobile widths, light/dark mode if supported) and verify interactive states (hover, focus-visible, open/close, keyboard tab order).
