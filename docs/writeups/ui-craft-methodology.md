---
title: "UI Craft Methodology (Evolving)"
type: writeup
status: active
created: 2026-12-20
last_verified: 2026-12-20
stale_after: 2027-06-20
applies_to:
  - skills/ui-craft/
  - skills/ui-audit/
  - skills/break-ui/
supersedes: []
related:
  - ./prior-art-and-ecosystem.md
  - ./extendable-architecture.md
  - ./testing-and-mutation.md
---

# UI Craft Methodology (Evolving)

An evolving methodology for building **React / Next.js + Tailwind CSS + Radix / shadcn/ui** interfaces whose visual language matches the job of the product surface—counteracting default "AI slop" UI while staying adaptable across different product types.

> **Living document:** Refine this writeup as your taste and reference systems evolve. When a new heuristic proves itself in real projects, fold it back into the modular skills below.

## Core Thesis: Taste Follows the Product Surface

Great UI is not one fixed aesthetic—it depends on the task at hand:

- **Operational Portals & Consoles (e.g., AWS Cloudscape / AWS Console, Cloudflare):** Optimize for information density, scannability, predictable navigation, fast tables/filters, and unmistakable destructive actions. Use a crisp white panel + cool light-gray canvas palette anchored by a dark slate global nav bar, clean humanist/geometric sans typography (`IBM Plex Sans` / `Inter` / `Open Sans`), and a single restrained primary action blue. Keep the sidebar lean for distinct top-level experiences (Services, API Keys, Platform — never table sub-filters), never use colored left-edge accent strips on active nav items, use custom-styled accessible dropdowns instead of raw native `<select>`, and make the top global search open an AWS-style quick menu (Recently Visited, Important Settings, Services) on click. Flashy marketing flourishes hurt usability here.
- **Productivity & Workspace Apps (e.g., Linear, Vercel, Raycast):** Optimize for crisp hierarchy, restrained color, keyboard-first workflows, and snappy tactile micro-interactions.
- **Marketing & Landing Pages:** Optimize for expressive typography, bold visual contrast, purposeful storytelling motion, and memorable focal points—without falling into generic AI templates.

Every project anchors its Surface Archetype and tokens in a **`DESIGN.md`** before screens are built.

## The Five Workflow Loops

1. **`DESIGN.md` First:** Establish the Surface Archetype, color/spacing/typography tokens, and explicit anti-patterns up front ([template](../../skills/ui-craft/references/design-md-template.md)).
2. **Multi-Variant Prototyping (Novel UI):** For new, high-visibility, or ambiguous components, explore **2–3 genuinely distinct structural directions** behind a dev-only switcher, compare in the browser, and delete the losers before committing.
3. **Anti-Slop & Accessibility Audit:** Run a structured craft review catching AI clichés, token drift, typography/spacing defects, WCAG/Radix accessibility issues, and motion mistakes with terse `file:line` fixes.
4. **Adversarial Stress-Testing (`break-ui`):** Explicitly break every non-trivial component across 7 axes—empty, loading/slow, error, long-string overflow, extreme numbers/scale, narrow mobile (`375px`) & zoom, and keyboard-only interaction.
5. **Real Browser Verification:** Never trust code inspection alone; verify rendered desktop/mobile layouts and interactive states in a real browser.

## Modular Skills Implementing This Methodology

| Skill | Responsibility | Location |
| :--- | :--- | :--- |
| **`ui-craft`** | `DESIGN.md` setup, Surface Archetype alignment, multi-variant prototyping, React/Tailwind/Radix craft rules, and browser verification. | [skills/ui-craft/SKILL.md](../../skills/ui-craft/SKILL.md) |
| **`ui-audit`** | Anti-slop, token compliance, typography/rhythm, accessibility, and motion review (`file:line` output). | [skills/ui-audit/SKILL.md](../../skills/ui-audit/SKILL.md) |
| **`break-ui`** | Adversarial 7-axis state, overflow, viewport, and keyboard stress-testing before shipping. | [skills/break-ui/SKILL.md](../../skills/break-ui/SKILL.md) |

## How This Methodology Evolves

- When you spot a great real-world portal, landing page, or micro-interaction pattern, capture the specific rule here (not just a screenshot link) and promote stable rules into `ui-craft`, `ui-audit`, or `break-ui`.
- Run `doc-garden` periodically so this writeup and the three UI skills never drift out of sync.

## See Also

- [Prior Art & Agentic Taste Ecosystem](./prior-art-and-ecosystem.md)
- [Extendable Architecture Philosophy](./extendable-architecture.md)
- [Testing & Mutation Testing Philosophy](./testing-and-mutation.md)
