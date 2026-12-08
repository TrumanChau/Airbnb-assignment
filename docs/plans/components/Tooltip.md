---
kind: component
component: Tooltip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=235-2931&m=dev
facts_complete: true
open_questions: 0
---

# Tooltip Update Plan

## 1. Request and Rules

- **Request:** Update existing Tooltip component to match Figma design with Title On/Off and Color White/Black variants.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `235:2931`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Tooltip with arrow, close button, optional title | Update existing Tooltip component | Pending |
| Variants | 16 combinations: State × Title × Color | Add `color` and `title` props | Pending |
| Close button | X icon in top-right | Add close button with onClick | Pending |
| Arrow | SVG pointer on each side | Add arrow SVG per align | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Tooltip/Tooltip.tsx` — basic tooltip with align, label, children
- **Current features:** Opens on hover/focus, closes on blur/Escape, 4 align positions
- **Change needed:** Add color variant, title support, close button, arrow SVG
- **Files to change:**
  - `src/components/Tooltip/Tooltip.tsx` — add color, title, onClose props, arrow SVG
  - `src/components/Tooltip/Tooltip.css` — update styles for color variants, title, arrow
  - `src/components/Tooltip/Tooltip.stories.tsx` — add stories for all variants

## 4. Nested Parts

No nested Figma instances. Tooltip is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — tooltip is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | State | Title | Color | Size | Status |
|---|---|---|---|---|---|---|
| 235:2881 | read | Top | Off | White | 253×112 | confirmed |
| 235:3288 | read | Top | Off | Black | 253×112 | confirmed |
| 235:3174 | read | Top | On | White | 253×137 | confirmed |
| 235:3324 | read | Top | On | Black | 253×137 | confirmed |
| 235:2932 | read | Bottom | Off | White | 253×112 | confirmed |
| 235:3294 | read | Bottom | On | White | 253×112 | confirmed |
| 235:3242 | read | Bottom | On | White | 253×137 | confirmed |
| 235:3332 | read | Bottom | On | Black | 253×137 | confirmed |
| 235:2950 | read | Left | Off | White | 253×112 | confirmed |
| 235:3300 | read | Left | Off | Black | 253×112 | confirmed |
| 235:3264 | read | Left | On | White | 253×139 | confirmed |
| 235:3340 | read | Left | On | Black | 253×139 | confirmed |
| 235:2959 | read | Right | Off | White | 254×112 | confirmed |
| 235:3306 | read | Right | Off | Black | 254×112 | confirmed |
| 235:3275 | read | Right | On | White | 254×139 | confirmed |
| 235:3348 | read | Right | On | Black | 254×139 | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| White bg | #FFFFFF | shade-01 | bg | `var(--color-bg)` | ✓ | Color=White |
| White text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | Color=White |
| Black bg | #222222 | shade-02 | text | `var(--color-text)` | ✓ | Color=Black |
| Black text | #FFFFFF | shade-01 | bg | `var(--color-bg)` | ✓ | Color=Black |
| Border | #D3D3D3 | neutral-04 | border-strong | `var(--color-border-strong)` | ✓ | |
| Close icon (White) | #222222 | shade-02 | text | `var(--color-text)` | ✓ | Color=White |
| Close icon (Black) | #FFFFFF | shade-01 | bg | `var(--color-bg)` | ✓ | Color=Black |

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Union (arrow) | Figma SVG | 253×121, varies by state | all variants | ✓ |
| Clear (close) | Figma SVG | 32×32, #222222 or #FFFFFF | all variants | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Content text | Body Copy/14pt Regular | 14px | --text-type-body-copy-14pt-regular | ✓ |
| Title text | Body Copy/14pt Semibold | 14px, weight 590 | --text-type-body-copy-14pt-semibold | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `align` | existing | `"top" \| "bottom" \| "left" \| "right"` | arrow position | ✓ existing |
| `label` | existing | `string?` | tooltip content | ✓ existing |
| `title` | Figma Title=On | `string?` | optional title above content | pending |
| `color` | Figma Color | `"white" \| "black"`, default `"white"` | background/text color | pending |
| `onClose` | close button | `() => void` | called when X clicked | pending |
| `children` | existing | `ReactNode` | anchor element | ✓ existing |

## 10. Q&A

No open questions. All facts confirmed from Figma.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| White variant | White bg, dark text | `color="white"` | screenshot |
| Black variant | Black bg, white text | `color="black"` | screenshot |
| Title On | Title text above content | `title` prop | screenshot |
| Title Off | No title | no `title` prop | screenshot |
| Close button | X icon visible, clickable | visual + click | test |
| Arrow position | Correct per align | `align` prop | screenshot |
| Hover/Focus | Opens tooltip | mouse/keyboard | test |
| Escape | Closes tooltip | keyboard | test |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Tooltip` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Tooltip` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
