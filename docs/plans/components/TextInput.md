---
kind: component
component: TextInput
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=208-2159&m=dev
facts_complete: true
open_questions: 0
---

# TextInput Implementation Plan

## 1. Request and Rules

- **Request:** Implement the TextInput component from Figma with all states (Default, Filled, Hover, Focus), error status, optional label, helper text, and icon. Update Storybook.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `208:2159`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Text input field with label, helper text, and optional icon | Standard form input component | Pending |
| Click action | Click focuses the input | Native `<input>` focus behavior | Pending |
| Keyboard | Tab to focus, type to enter text | Native input behavior | Pending |
| States | Default, Filled (has value), Hover, Focus | CSS pseudo-classes + value check | Pending |
| Error status | Shows error border, error icon, error message | `error` prop with `errorMessage` | Pending |

## 3. Existing Component and Change Scope

- **Existing:** No TextInput component exists
- **Change needed:** Create new component
- **Files to create:**
  - `src/components/TextInput/TextInput.tsx`
  - `src/components/TextInput/TextInput.css`
  - `src/components/TextInput/TextInput.stories.tsx`
  - `src/components/TextInput/index.ts`

## 4. Nested Parts

No nested Figma instances. All icons are drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — input is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Icon | Code link | Status |
|---|---|---|---|---|---|---|---|
| 208:2065: Default, Label=on, Helper=on, Icon=on | read | base state | root | border #B0B0B0 | calendar | — | confirmed |
| 208:2137: Hover, Label=on, Helper=on, Icon=on | read | `:hover` | root | border #222222 | calendar | CSS | confirmed |
| 208:2154: Focus, Label=on, Helper=off, Icon=off | read | `:focus` | root | border #222222 | none | CSS | confirmed |
| 208:2140: Filled, Label=on, Helper=off, Icon=off | read | has value | root | underline style, text #222222 | line | CSS | confirmed |
| 208:2060: Error, Label=on, Helper=on, Icon=on | read | error state | root | border #C13515, bg #FEF8F6, error icon | warning + calendar | CSS | confirmed |

**State logic:**
- Default: empty input, border #B0B0B0
- Filled: has value, underline appears (imgLine2), text visible
- Hover: `:hover` pseudo-class, border darkens to #222222
- Focus: `:focus` pseudo-class, border #222222
- Error: `error` prop, border #C13515, background #FEF8F6, error icon + message

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Hover/Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Input text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Placeholder | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Label | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Helper text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Error border | #C13515 | error-02 | danger | `var(--color-danger)` | ✓ | |
| Error text/icon | #C13515 | error-02 | danger | `var(--color-danger)` | ✓ | |
| Error background | #FEF8F6 | error-01 | input-error-bg | `var(--color-input-error-bg)` | ✓ | Q-02 resolved: new token |

**Q-01:** Default border #B0B0B0 (neutral-06) has no semantic role. Options:
- (A) Use `--color-text-disabled` (neutral-05 = #C2C2C2) — slightly lighter
- (B) Use `--color-border-strong` (neutral-05 = #C2C2C2) — same value, different semantics
- (C) Add new semantic token --color-input-border

**Q-02:** Error background #FEF8F6 (error-01) has no semantic role. Options:
- (A) Add new semantic token --color-input-error-bg
- (B) Use `--color-surface` (neutral-01 = #F7F7F7) — different color
- (C) Don't use background for error state

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Calendar today | Figma SVG | 16×16, #222222 | Icon=on variants | ✓ |
| Warning (error) | Figma SVG | 16×16, #C13515 | Error variants | ✓ |
| Line2 (underline) | Figma SVG | 496×1, #717171 | Filled variants | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Label | Body Copy/14pt Regular | 14px | --text-input-label | Q-03 resolved: new token |
| Input text | Body Copy/16pt Regular | 16px | --text-input | Q-03 resolved: new token |
| Helper/Error text | Body Copy/12pt Regular | 12px | --text-input-helper | Q-03 resolved: new token |

**Q-03:** Text styles 12pt, 14pt, 16pt have no existing tokens. Options:
- (A) Use inline font-size values (breaks token rule)
- (B) Add new tokens: --text-input-label (14px), --text-input (16px), --text-input-helper (12px)
- (C) Use closest existing tokens

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `label` | Figma Label=on | `string?` | shows label above input | — | pending |
| `placeholder` | placeholder text | `string?` | shows when empty | — | pending |
| `value` | controlled value | `string` | input value | — | pending |
| `defaultValue` | uncontrolled | `string?` | initial value | — | pending |
| `helperText` | Figma Helper=on | `string?` | shows helper below input | — | pending |
| `error` | Figma Status=Error | `boolean`, default `false` | shows error styles | — | pending |
| `errorMessage` | error message | `string?` | shows below input when error | — | pending |
| `icon` | Figma Icon=on | `"calendar" \| null`, default `null` | shows icon inside input | — | pending |
| `onChange` | input change | `(e) => void` | callback | — | pending |
| `onFocus` | focus event | `(e) => void` | callback | — | pending |
| `onBlur` | blur event | `(e) => void` | callback | — | pending |
| `disabled` | disabled state | `boolean`, default `false` | native disabled | Tab skips | pending |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Default border #B0B0B0 has no semantic role | (A) Use --color-text-disabled, (B) Use --color-border-strong, (C) Add new token | Use --color-text-disabled (#C2C2C2) (chosen in chat) | resolved |
| Q-02 | Error background #FEF8F6 has no semantic role | (A) Add new token, (B) Use --color-surface, (C) No background | Add new token --color-input-error-bg (chosen in chat) | resolved |
| Q-03 | Text styles 12pt/14pt/16pt have no tokens | (A) Inline values, (B) Add new tokens, (C) Use closest existing | Add new tokens (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #B0B0B0 or mapped token | Computed style | screenshot |
| Focus state | Border #222222 | Tab key | test |
| Hover state | Border #222222 | `:hover` | test |
| Error state | Border #C13515, bg, error icon | `error` prop | screenshot |
| Filled state | Underline, visible text | has value | screenshot |
| Label shows | 14px above input | `label` prop | screenshot |
| Helper text shows | 12px below input | `helperText` prop | screenshot |
| Error message shows | 12px, #C13515 | `errorMessage` prop | screenshot |
| Calendar icon | 16×16 inside input | `icon="calendar"` | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check TextInput` | pass |
| ai:verify | stories render+play | `pnpm ai:verify TextInput` | pass |

## 12. User Review

- Pending user decisions on Q-01, Q-02, Q-03
- After approval, implementation order: CSS → TSX → Stories → verify
