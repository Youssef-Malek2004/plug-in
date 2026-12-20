---
name: break-ui
description: Use when stress-testing any non-trivial UI component or screen before completion across empty, loading, error, overflow, extreme data, narrow mobile, and keyboard-only states.
---

# Break UI — Adversarial State & Layout Stress-Testing

Happy-path screenshots hide real-world UI bugs. Before finishing any non-trivial UI component or screen, systematically try to **break** it across every failure mode below.

## 1. The 7 Stress Axes

| Axis | What to Throw at the UI | What Must Hold |
| :--- | :--- | :--- |
| **1. Empty** | Zero items, empty search/filter results, `null`/`undefined` optional fields. | Intentional empty state with clear next action (and distinguish *no data yet* from *no filter matches*). No broken icons or raw `"undefined"`. |
| **2. Loading & Slow** | Pending initial load, slow mutation/submit, partial streaming data. | Layout-stable skeletons or spinners (zero CLS jump); submit buttons disable or show pending state to prevent double-submits. |
| **3. Error** | 500 API failure, network offline, validation errors, partial failure. | Actionable inline error state with retry/recovery path; user input is preserved (never wiped on submit error). |
| **4. Text Overflow** | 120-character unbroken strings (`superlongemailaddresswithoutspaces@example.com`), 3-line titles, multi-word translations. | Clean truncation (`truncate` / `line-clamp-*`) or wrapping (`break-words` / `min-w-0` on flex children). Never pushes sibling buttons off-screen or breaks horizontal scroll. |
| **5. Extreme Data & Scale** | `0`, `-1`, `999,999,999.99`, 1 item vs. 1,000 items, 15 tags/badges in one cell. | Formatted numbers (`tabular-nums`), capped/collapsed overflow (`+12 more`), pagination or virtualization for large lists. |
| **6. Viewport & Zoom** | Narrow mobile (`375px`), tablet (`768px`), ultrawide (`1920px`), 200% browser zoom, light & dark themes. | Zero unintentional horizontal overflow; readable line lengths; sticky headers/drawers don't trap content. |
| **7. Keyboard & Pointer Edge Cases** | Tabbing through entire view, `Escape` to close modals/popovers, rapid double-clicking, pressing `Enter` inside forms. | Visible focus ring at every stop; focus returns to trigger on modal close; no stuck overlays or duplicate requests. |

## 2. How to Execute

1. **Inspect state modeling first:** Check the component code to verify all states (`empty`, `loading`, `error`, `ready`) are explicitly handled—not implicitly falling through.
2. **Verify in a real browser:** Exercise at least the narrow mobile viewport (`375px`), desktop viewport, empty/error states, and long-string overflow (via dev fixtures, mocked responses, or DOM inspection).
3. **Fix root layout bugs, not symptom hacks:**
   - Flex child overflowing? Add `min-w-0` on the flex container/item rather than hardcoded pixel widths.
   - Grid blowing out? Use `minmax(0, 1fr)` instead of `1fr`.
   - Button text wrapping awkwardly? Use `shrink-0 whitespace-nowrap` on compact actions.
4. **Report what was tested:** Briefly note which stress states were verified and any edge cases fixed.
