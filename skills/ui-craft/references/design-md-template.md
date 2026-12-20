# DESIGN.md — Project Design Contract

> Fill this out once per project before building screens. Update it as visual decisions evolve.

## 1. Surface Archetype & Product Tone

- **Archetype:** `Operational Portal` | `Productivity App` | `Marketing / Landing` | `Hybrid`
- **Reference inspirations:** *(e.g., AWS Console for resource tables; Linear for command palette)*
- **Density target:** `Compact` | `Balanced` | `Spacious`
- **Brand personality (3 adjectives):** *(e.g., utilitarian, calm, precise)*

## 2. Design Tokens

- **Typography:**
  - Display / Headings: *(font family, weights, tracking — e.g., `IBM Plex Sans` / `Inter` / `Open Sans` for Operational Portals; expressive serif/display sans for Marketing)*
  - Body UI: *(font family, base size, line-height)*
  - Monospace / Data: *(font family; always `tabular-nums` for metrics/tables)*
- **Color System (prefer semantic CSS variables / OKLCH):**
  - Chrome / Nav: *(e.g., AWS Cloudscape-style dark slate top nav `#0f141a` on light cool-gray canvas `#f2f3f3` with crisp white `#ffffff` panels for Operational Portals)*
  - Surfaces: `bg-canvas`, `bg-surface`, `bg-elevated`
  - Text: `text-primary`, `text-secondary`, `text-muted`
  - Borders: `border-subtle`, `border-strong`
  - Accent: `accent-primary` *(e.g., restrained high-contrast blue `#0972d3` for links/primary CTAs in consoles)*, `accent-hover`
  - Semantic status: `status-success`, `status-warning`, `status-danger`, `status-info`
- **Spacing & Radii:**
  - Base rhythm: `4px` / `8px`
  - Radii: `radius-sm`, `radius-md`, `radius-lg`
- **Elevation:** *(shadow tokens or hairline border rules)*

## 3. Component & Interaction Conventions

- **Primitives:** Radix UI / shadcn/ui (`components/ui/`)
- **Forms & validation:** *(e.g., inline field errors on blur/submit, clear disabled vs. loading states)*
- **Tables & data views:** *(e.g., sticky headers, right-aligned numeric columns, explicit empty/filter-empty states)*
- **Motion policy:** *(e.g., functional transitions 150ms `ease-out`, zero decorative bounce on operational views)*

## 4. Explicit Anti-Patterns (Never Do Here)

- Never put a colored left-edge accent strip/border on active sidebar/nav items (use subtle fill + clean text weight instead).
- Never ship raw unstyled native `<select>` dropdowns in polished consoles (use custom-styled Radix Select / Popover menus).
- Keep the sidebar lean for distinct top-level experiences (API Keys, Platform, Services) — put sub-filters in page tabs/filters and put quick navigation (Recently Visited, Important Settings) in an AWS-style clickable top search menu.
- No nested cards; no purple gradients; no icon-in-circle feature grids; no hidden actions on hover-only without keyboard access.
