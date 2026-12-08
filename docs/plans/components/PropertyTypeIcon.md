---
kind: component
component: PropertyTypeIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=234-3911&m=dev
facts_complete: true
open_questions: 0
---

# PropertyTypeIcon Implementation Plan

## 1. Request and Rules

- **Request:** Implement the PropertyTypeIcon component from Figma with 4 variants (house, apartment, guesthouse, hotel).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `234:3911`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Property type icon (32×32) | New PropertyTypeIcon component | Pending |
| Variants | house, apartment, guesthouse, hotel | `type` prop | Pending |
| Click action | Not interactive | Display only | Pending |

## 3. Existing Component and Change Scope

- **Existing:** No PropertyTypeIcon component exists
- **Change needed:** Create new component
- **Files to create:**
  - `src/components/PropertyTypeIcon/PropertyTypeIcon.tsx`
  - `src/components/PropertyTypeIcon/PropertyTypeIcon.css`
  - `src/components/PropertyTypeIcon/PropertyTypeIcon.stories.tsx`
  - `src/components/PropertyTypeIcon/index.ts`

## 4. Nested Parts

No nested Figma instances. PropertyTypeIcon is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — icon is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | Type | Size | Key features | Status |
|---|---|---|---|---|---|
| 234:3912: house | read | house | 32×32 | House icon SVG | confirmed |
| 234:3914: Apartment | read | apartment | 32×32 | Apartment icon SVG | confirmed |
| 234:3933: Guesthouse | read | guesthouse | 32×32 | Guesthouse icon SVG | confirmed |
| 234:3942: Hotel | read | hotel | 32×32 | Hotel icon SVG | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Icon color | #222222 | shade-02 | text | `var(--color-text)` | ✓ | all variants |

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| House | Figma SVG | 32×32, #222222 | house variant | ✓ |
| Apartment | Figma SVG | 32×32, #222222 | apartment variant | ✓ |
| Guesthouse | Figma SVG | 32×32, #222222 | guesthouse variant | ✓ |
| Hotel | Figma SVG | 32×32, #222222 | hotel variant | ✓ |

## 8. Typography

No typography needed - this is an icon-only component.

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `type` | Figma variant | `"house" \| "apartment" \| "guesthouse" \| "hotel"` | selects icon | pending |

## 10. Q&A

No open questions. All facts confirmed.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| House icon | Correct SVG rendered | Storybook | screenshot |
| Apartment icon | Correct SVG rendered | Storybook | screenshot |
| Guesthouse icon | Correct SVG rendered | Storybook | screenshot |
| Hotel icon | Correct SVG rendered | Storybook | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check PropertyTypeIcon` | pass |
| ai:verify | stories render+play | `pnpm ai:verify PropertyTypeIcon` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
