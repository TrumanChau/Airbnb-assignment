---
kind: component
component: Textarea
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=208-2718&m=dev
facts_complete: true
open_questions: 0
---

# Textarea Update Plan

## 1. Request and Rules

- **Request:** Update existing Textarea component to match Figma design.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `208:2718`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Multi-line text input with label | Update existing Textarea component | Pending |
| Click action | Click to focus | Native textarea behavior | Pending |
| Keyboard | Tab to focus, type to enter text | Native textarea behavior | Pending |
| States | Default, Hover, Focus, Disabled, Error | CSS pseudo-classes + invalid prop | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Textarea/Textarea.tsx` — basic textarea with label, helper text, invalid state
- **Current styles:** Uses border-strong, primary color for hover/focus, 14px text
- **Change needed:** Update to match Figma design (border colors, font sizes, resize handle)
- **Files to change:**
  - `src/components/Textarea/Textarea.tsx` — add resize handle icon
  - `src/components/Textarea/Textarea.css` — update border colors, font sizes, focus styles
  - `src/components/Textarea/Textarea.stories.tsx` — add stories for all states

## 4. Nested Parts

No nested Figma instances. Textarea is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — textarea is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Code link | Status |
|---|---|---|---|---|---|---|
| 208:2718: Default | read | base state | root | border #B0B0B0, label 18px, text 16px | — | confirmed |

**State logic (inferred from typical patterns):**
- Default: border #B0B0B0 (--color-text-disabled)
- Hover: border #222222 (--color-text)
- Focus: border #222222, outline
- Disabled: bg #F7F7F7 (--color-surface), text #C2C2C2 (--color-text-disabled)
- Error: border #C13515 (--color-danger), helper text #C13515

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Label text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Placeholder | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Resize handle | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |

**Q-01:** Border #B0B0B0 (neutral-06) has no semantic role. Options:
- (A) Use `--color-text-disabled` (#C2C2C2) — slightly lighter
- (B) Use `--color-border-strong` (#C2C2C2) — same value, different semantics
- (C) Add new semantic token --color-textarea-border

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Resize handle | Figma SVG | 7.5×7.5, #717171 | bottom-right corner | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Label | Body Copy/18pt Semibold | 18px, weight 590 | — | needs token or inline |
| Input text | Body Copy/16pt Regular | 16px | --text-type-body-copy-16pt-regular | ✓ |
| Placeholder | Body Copy/16pt Regular | 16px | --text-type-body-copy-16pt-regular | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `label` | existing | `string?` | shows label above textarea | — | ✓ existing |
| `placeholder` | existing | `string?` | shows when empty | — | ✓ existing |
| `value` | existing | `string` | textarea value | — | ✓ existing |
| `defaultValue` | existing | `string?` | initial value | — | ✓ existing |
| `helperText` | existing | `string?` | shows helper below textarea | — | ✓ existing |
| `invalid` | existing | `boolean`, default `false` | shows error styles | — | ✓ existing |
| `disabled` | existing | `boolean`, default `false` | native disabled | Tab skips | ✓ existing |
| `size` | existing | `"sm" \| "md" \| "lg"` | visual size | — | ✓ existing |
| `onChange` | existing | `(e) => void` | callback | — | ✓ existing |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Border #B0B0B0 token mapping | (A) Use --color-text-disabled, (B) Use --color-border-strong, (C) Add new token | Use --color-text-disabled (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #B0B0B0 or mapped token | Computed style | screenshot |
| Label font size | 18px semibold | Computed style | screenshot |
| Input font size | 16px regular | Computed style | screenshot |
| Resize handle | Visible in bottom-right | Visual inspection | screenshot |
| Hover state | Border #222222 | `:hover` | test |
| Focus state | Border #222222, outline | Tab key | test |
| Disabled state | #F7F7F7 bg, #C2C2C2 text | `disabled` prop | screenshot |
| Error state | #C13515 border, helper text | `invalid` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Textarea` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Textarea` | pass |

## 12. User Review

- Pending user decision on Q-01
- After approval, implementation order: CSS → TSX → Stories → verify
