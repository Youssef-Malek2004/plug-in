---
name: ui-audit
description: Use when reviewing, polishing, or auditing React / Next.js / Tailwind / Radix UI code for AI design slop, DESIGN.md token drift, accessibility defects, spacing/typography issues, and motion mistakes. Outputs terse, actionable file:line findings and fixes.
---

# UI Audit — Anti-Slop, Craft & Accessibility Review

Audit UI changes with a strict design-engineering eye. Report concrete, actionable defects as `file:line` items rather than vague prose feedback.

## 1. Context Check

1. Read `DESIGN.md` (if present) to load the project's Surface Archetype, tokens, and explicit anti-patterns.
2. Inspect the modified or target UI files (`*.tsx`, `*.css`, Tailwind configs).

## 2. Audit Checklist

### A. Anti-Slop & Visual Discipline
- **Nested card bloat:** Cards wrapped inside cards with redundant borders/padding.
- **Banned active-nav accent strips:** Colored left-edge border strips (`border-left: 3px solid ...`) on sidebar/nav items—especially on rounded items where corners clip awkwardly. Use a clean subtle fill + crisp text weight instead.
- **Unstyled native `<select>` dropdowns:** Raw browser `<select>` elements in polished consoles; replace with custom-styled Radix Select / Popover menus with clean hover/selected states and keyboard navigation.
- **Sidebar clutter:** Sidebars stuffed with table sub-filters instead of distinct top-level experiences (e.g., Services, API Keys, Platform/Settings). Operational consoles should also pair a lean sidebar with a clickable top global search menu (Recently Visited + Important Settings + Services).
- **AI cliché patterns:** Unmotivated purple-to-blue gradients, gratuitous glassmorphism, icon-in-colored-circle 3-column feature grids, badge/status-chip soup.
- **Surface mismatch:** Flashy marketing tropes leaking into an Operational Portal, or flat unstyled forms on a flagship Marketing page.
- **Token drift:** Hardcoded hex/rgb values, arbitrary magic spacing (`p-[13px]`), or ad-hoc font sizes bypassing `DESIGN.md` / Tailwind tokens.
- **Visual noise:** Redundant labels, heavy solid borders where subtle hairlines or layered shadows belong, competing primary CTAs in the same viewport.

### B. Typography, Layout & Rhythm
- **Hierarchy:** Clear distinction between display/page title, section headers, body copy, and muted metadata.
- **Numeric alignment:** Missing `tabular-nums` on dynamic metrics, table columns, timers, or prices; numeric table columns not right-aligned.
- **Spacing rhythm:** Inconsistent vertical/horizontal spacing breaking the 4px/8px grid.
- **Optical alignment:** Icons misaligned with text baselines; inconsistent icon stroke widths or sizes within the same control group.

### C. Accessibility & Interaction (WCAG / Radix)
- **Semantic HTML:** Clickable `<div>` or `<span>` instead of `<button>` or `<a>`.
- **Keyboard & Focus:** Missing `focus-visible` rings, broken tab order, hover-only actions unreachable by keyboard, hand-rolled modals/dropdowns instead of Radix primitives.
- **Labels & ARIA:** Icon-only buttons missing `aria-label` or `sr-only` text; form inputs without associated `<label>`; missing `aria-live` on async status/error banners.
- **Contrast & Targets:** Low-contrast muted text (< 4.5:1 for normal text, < 3:1 for large text/UI icons); touch/click targets smaller than 36–44px on mobile.

### D. Motion & Performance
- **Wrong easing:** `ease-in` used for entering elements (should be `ease-out`); sluggish transitions (> 300ms for routine UI controls).
- **Layout thrashing:** Animating `width`, `height`, `top`, or `left` instead of `transform` / `opacity`.
- **Reduced motion:** Animations lacking `motion-reduce:` / `prefers-reduced-motion` handling.

## 3. Output Format

Group findings by severity (`Blocking`, `Craft`, `Polish`), using terse `file:line` pointers:

```text
[Blocking] src/components/UserTable.tsx:42 — Clickable <tr> without keyboard handler or link; use a button/link cell with focus-visible styles.
[Craft]    src/components/MetricsCard.tsx:19 — Missing `tabular-nums` on live counter causes horizontal jitter.
[Polish]   src/components/FilterBar.tsx:64 — Nested border-gray-200 inside bordered card; remove inner border and use subtle background separation.
```

Fix all `Blocking` items before concluding; ask or fix `Craft`/`Polish` items according to task scope.
