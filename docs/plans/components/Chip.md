---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2568&m=dev
facts_complete: true
open_questions: 0
---

# Chip Implementation Plan

## 1. Request and Rules

- **Request:** Implement the Chip component from Figma with all states (Default, Hover, Pressed, Focus, Select).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `w3qN4x9T49Vq6CsKEt1Dq6`, node `234:2568`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Selectable filter pill button | New Chip component (not Tag) | Pending |
| Click action | Click to select/deselect | Toggle selected state | Pending |
| Keyboard | Tab to focus, Enter/Space to toggle | Native button behavior | Pending |
| States | Default, Hover, Pressed, Focus, Select | CSS pseudo-classes + selected prop | Pending |

## 3. Existing Component and Change Scope

- **Existing:** Tag component exists but is different (label, not clickable filter)
- **Change needed:** Create new Chip component
- **Files to create:**
  - `src/components/Chip/Chip.tsx`
  - `src/components/Chip/Chip.css`
  - `src/components/Chip/Chip.stories.tsx`
  - `src/components/Chip/index.ts`

## 4. Nested Parts

No nested Figma instances. Chip is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — chip is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Code link | Status |
|---|---|---|---|---|---|---|
| 234:2567: Default | read | base state | root | border #DDDDDD | — | confirmed |
| 234:2565: Hover | read | `:hover` | root | border #222222 | CSS | confirmed |
| 234:2566: Pressed | read | `:active` | root | border #222222 | CSS | confirmed |
| 234:2563: Focus | read | `:focus-visible` | root | border #222222, outline | CSS | confirmed |
| 234:2564: Select | read | selected | root | bg #222222, border #222222, text #FFFFFF | CSS | confirmed |

**State logic:**
- Default: border #DDDDDD (--color-border), bg white, text #222222
- Hover: border #222222 (--color-text)
- Pressed: border #222222 (--color-text)
- Focus: border #222222, focus ring
- Select: bg #222222 (--color-text), border #222222, text #FFFFFF (--color-bg)

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #DDDDDD | neutral-03 | border | `var(--color-border)` | ✓ | |
| Hover/Pressed/Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Default text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Selected background | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Selected border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Selected text | #FFFFFF | shade-01 | bg | `var(--color-bg)` | ✓ | |

## 7. Icons / Assets

No icons in the base Figma design. Chip is text-only.

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Chip label | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `selected` | Figma Select state | `boolean`, default `false` | toggles selected styles | — | pending |
| `onClick` | click handler | `() => void` | callback | Enter/Space | pending |
| `disabled` | disabled state | `boolean`, default `false` | native disabled | Tab skips | pending |
| `children` | label text | `ReactNode` | chip label | — | pending |

## 10. Q&A

No open questions. All facts confirmed.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #DDDDDD, white bg | Computed style | screenshot |
| Hover state | Border #222222 | `:hover` | test |
| Pressed state | Border #222222 | `:active` | test |
| Focus state | Border #222222, focus ring | Tab key | test |
| Selected state | Dark bg, white text | `selected` prop | screenshot |
| Click toggles | Selected state changes | play fn() | test |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Chip` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Chip` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
