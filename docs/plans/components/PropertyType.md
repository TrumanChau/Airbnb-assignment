---
kind: component
component: PropertyType
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2853&m=dev
facts_complete: true
open_questions: 0
---

# PropertyType Implementation Plan

## 1. Request and Rules

- **Request:** Implement the PropertyType component from Figma with all states (Default, Hover, Pressed, Focus, Selected).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `w3qN4x9T49Vq6CsKEt1Dq6`, node `234:2853`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Selectable property type card | New PropertyType component | Pending |
| Click action | Click to select | Toggle selected state | Pending |
| Keyboard | Tab to focus, Enter/Space to toggle | Native button behavior | Pending |
| States | Default, Hover, Pressed, Focus, Selected | CSS pseudo-classes + selected prop | Pending |

## 3. Existing Component and Change Scope

- **Existing:** No PropertyType component exists
- **Change needed:** Create new component
- **Files to create:**
  - `src/components/PropertyType/PropertyType.tsx`
  - `src/components/PropertyType/PropertyType.css`
  - `src/components/PropertyType/PropertyType.stories.tsx`
  - `src/components/PropertyType/index.ts`

## 4. Nested Parts

No nested Figma instances. PropertyType is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — property type is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Code link | Status |
|---|---|---|---|---|---|---|
| 234:2852: Default | read | base state | root | border #DDDDDD | — | confirmed |
| 234:2850: Hover | read | `:hover` | root | border #222222 | CSS | confirmed |
| 234:2848: Pressed | read | `:active` | root | border #222222 | CSS | confirmed |
| 234:2851: Focus | read | `:focus-visible` | root | border #222222, outline | CSS | confirmed |
| 234:2849: Selected | read | selected | root | bg #F7F7F7, border #222222 | CSS | confirmed |

**State logic:**
- Default: border #DDDDDD (--color-border), bg white
- Hover: border #222222 (--color-text)
- Pressed: border #222222 (--color-text)
- Focus: border #222222, focus ring
- Selected: bg #F7F7F7 (--color-surface), border #222222 (--color-text)

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #DDDDDD | neutral-03 | border | `var(--color-border)` | ✓ | |
| Hover/Pressed/Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Selected background | #F7F7F7 | neutral-01 | surface | `var(--color-surface)` | ✓ | |
| Selected border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Icon/text color | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| House icon | Figma SVG | 32×32, #222222 | all variants | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Label | Body Copy/16pt Semibold | 16px, weight 590 | --text-type-body-copy-16pt-semibold | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `selected` | Figma Selected state | `boolean`, default `false` | toggles selected styles | — | pending |
| `onClick` | click handler | `() => void` | callback | Enter/Space | pending |
| `disabled` | disabled state | `boolean`, default `false` | native disabled | Tab skips | pending |
| `icon` | property type icon | `ReactNode` | icon above label | — | pending |
| `label` | property type name | `string` | label text | — | pending |

## 10. Q&A

No open questions. All facts confirmed.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #DDDDDD, white bg | Computed style | screenshot |
| Hover state | Border #222222 | `:hover` | test |
| Pressed state | Border #222222 | `:active` | test |
| Focus state | Border #222222, focus ring | Tab key | test |
| Selected state | #F7F7F7 bg, #222222 border | `selected` prop | screenshot |
| Click toggles | Selected state changes | play fn() | test |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check PropertyType` | pass |
| ai:verify | stories render+play | `pnpm ai:verify PropertyType` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
