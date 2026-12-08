---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=208-3237&m=dev
facts_complete: true
open_questions: 0
---

# Accordion Implementation Plan

## 1. Request and Rules

- **Request:** Implement the Accordion from Figma with Open/Closed states. Update styles and Storybook.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `208:3237`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Expandable content sections with title and chevron | Existing Accordion component matches this pattern | Pending |
| Click action | Click title toggles open/closed | Existing `toggle` function handles this | ✓ existing |
| Keyboard | Enter/Space toggles, Arrow keys move between headers | Existing keyboard handler implements WAI-ARIA pattern | ✓ existing |
| States | Open (628×242), Closed (628×50) | `aria-expanded` controls visibility | ✓ existing |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Accordion/Accordion.tsx` — full-featured accordion with multiple items, keyboard nav, ARIA
- **Current styles:** Uses smaller fonts (16px title, 14px content), 12px gap, 16px padding
- **Change needed:** Update to match Figma dimensions (22px title, 18px content, 16px gap, 24px padding)
- **Files to change:**
  - `src/components/Accordion/Accordion.css` — update font sizes, spacing, colors
  - `src/components/Accordion/Accordion.stories.tsx` — update story content to match Figma example
- **Impact:** Visual update only; API and behavior unchanged

## 4. Nested Parts

No nested Figma instances. The chevron is drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — accordion is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Icon | Code link | Status |
|---|---|---|---|---|---|---|---|
| 208:3235: Closed | read | base state | root | 628×50, gap 24px | chevron down | — | confirmed |
| 208:3236: Open | read | `aria-expanded=true` | root | 628×242, gap 32px, content visible | chevron up (rotated) | — | confirmed |

**Figma states not in code:** None — Open/Closed map to `aria-expanded` attribute.

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Title text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | all states |
| Content text (body) | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | open state |
| Content text (link) | #222222 | shade-02 | text | `var(--color-text)` | ✓ | underlined link |
| Divider line | #D3D3D3 | neutral-04 | border-strong | `var(--color-border-strong)` | ✓ | bottom border |
| Chevron | #222222 | shade-02 | text | `currentColor` | ✓ | inherits from trigger |

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Chevron (Medium) | Figma SVG inline | 16×16, stroke #222222, width 1.78 | all states | ✓ |
| Divider (Line 18) | Figma SVG inline | 628×1, stroke #D3D3D3 | all states | ✓ |

The existing component already has a chevron SVG that matches. The divider is rendered as a border.

## 8. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `items` | existing | `AccordionItem[]` | array of {id, title, content, disabled} | — | ✓ existing |
| `size` | existing | `"sm" \| "md" \| "lg"` | visual size variant | — | ✓ existing |
| `align` | existing | `"start" \| "end"` | chevron position | — | ✓ existing |
| `single` | existing | `boolean`, default `false` | only one item open at a time | — | ✓ existing |
| `defaultOpen` | existing | `string[]` | initially open item ids | — | ✓ existing |
| `disabled` | existing | `boolean` | disables all items | Tab skips, no click | ✓ existing |

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Figma uses 22px title font but no --text-type-* token exists for 22px | (A) Use closest existing --text-title (20px), (B) Add new token, (C) Use inline 22px | Use closest existing token --text-title (20px) (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Closed state height | ~50px | Computed style in Storybook | screenshot |
| Open state shows content | Content visible, ~242px total | Click trigger | test |
| Title font size | 22px (or closest token) | Computed style | screenshot |
| Content font size | 18px | Computed style | screenshot |
| Chevron rotation | 180deg when open | Computed transform | test |
| Divider color | #D3D3D3 | Computed style | screenshot |
| Click toggles | Opens/closes panel | play fn() | test |
| Keyboard nav | Arrow keys move focus | userEvent.tab + keyboard | test |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ds:guard | no token violations | `pnpm ds:guard` | pass |
| ai:check | no lint errors | `pnpm ai:check Accordion` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Accordion` | pass |

## 11. User Review

- Pending user decision on Q-01 (title font size token)
- After approval, implementation order: CSS → Stories → verify
