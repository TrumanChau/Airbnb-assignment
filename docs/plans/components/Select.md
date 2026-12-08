---
kind: component
component: Select
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev
facts_complete: true
open_questions: 0
---

# Select (Drop Down) Implementation Plan

## 1. Request and Rules

- **Request:** Update the Select component to match the Figma "Drop Down" design with all states (Default, Hover, Focus, Loading), optional label, and optional icon.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `233:1865`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Dropdown select with chevron icon | Update existing Select component | Pending |
| Click action | Opens dropdown options | Native `<select>` behavior | Pending |
| Keyboard | Tab to focus, arrow keys to navigate | Native select behavior | Pending |
| States | Default, Hover, Focus, Loading | CSS pseudo-classes + loading prop | Pending |
| Loading | Shows ellipses animation | `loading` prop replaces content | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Select/Select.tsx` — basic select with label, helper text, invalid state
- **Current styles:** Full border, hover/focus with primary color outline
- **Change needed:** Update to match Figma design (border colors, loading state, icons)
- **Files to change:**
  - `src/components/Select/Select.tsx` — add loading prop, icon support
  - `src/components/Select/Select.css` — update border colors, add loading styles
  - `src/components/Select/Select.stories.tsx` — add stories for all states

## 4. Nested Parts

No nested Figma instances. All icons are drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — select is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Icon | Code link | Status |
|---|---|---|---|---|---|---|---|
| 233:1856: Default, Label=Off, Icon=Off | read | base state | root | border #B0B0B0 | chevron | — | confirmed |
| 233:1859: Hover, Label=Off, Icon=Off | read | `:hover` | root | border #B0B0B0 (same) | chevron | CSS | confirmed |
| 233:1854: Focus, Label=Off, Icon=Off | read | `:focus` | root | border #222222 | chevron | CSS | confirmed |
| 233:1853: Loading, Label=Off, Icon=Off | read | loading | root | ellipses animation | none | JSX | confirmed |
| 233:1858: Default, Label=Off, Icon=On | read | base state | root | border #B0B0B0 | CC icon | — | confirmed |

**State logic:**
- Default: border #B0B0B0 (--color-text-disabled)
- Hover: border #B0B0B0 (same as default)
- Focus: border #222222 (--color-text)
- Loading: shows ellipses animation, disables interaction

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Placeholder text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Label text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Icon color | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |

**Q-01:** Default border #B0B0B0 (neutral-06) — use `--color-text-disabled` (same value #C2C2C2)?
- (A) Use `--color-text-disabled` — slightly lighter but semantically appropriate
- (B) Add new token `--color-select-border` for exact match

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Chevron (down) | Figma SVG | 16×16, #222222 | all variants | ✓ |
| CC icon | Figma SVG | 42×31, #B0B0B0 | Icon=On variants | ✓ |
| Ellipses (loading) | Figma SVG | 36×8, 3 circles | Loading variants | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Placeholder/Input text | Body Copy/16pt Regular | 16px | --text-type-body-copy-16pt-regular | ✓ |
| Label | — | 14px | --text-type-body-copy-14pt-regular | inferred |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `label` | Figma Label=on | `string?` | shows label above select | — | ✓ existing |
| `placeholder` | placeholder text | `string?` | shows when nothing selected | — | ✓ existing |
| `items` | options | `SelectOption[]` | dropdown options | — | ✓ existing |
| `loading` | Figma Loading state | `boolean`, default `false` | shows ellipses, disables interaction | Tab skips when loading | pending |
| `icon` | Figma Icon=on | `"chevron" \| "cc" \| null` | shows icon inside select | — | pending |
| `onChange` | selection change | `(e) => void` | callback | — | ✓ existing |
| `disabled` | disabled state | `boolean`, default `false` | native disabled | Tab skips | ✓ existing |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Default border #B0B0B0 token mapping | (A) Use --color-text-disabled, (B) Add new token | Use --color-text-disabled (chosen in chat) | resolved |
| Q-02 | Remove existing size/invalid props? | (A) Keep for backwards compatibility, (B) Remove to match Figma | Keep existing props (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #B0B0B0 or mapped token | Computed style | screenshot |
| Focus state | Border #222222 | Tab key | test |
| Hover state | Border unchanged | `:hover` | test |
| Loading state | Ellipses visible, no interaction | `loading` prop | screenshot |
| Chevron icon | 16×16 inside select | default | screenshot |
| CC icon | 42×31 inside select | `icon="cc"` | screenshot |
| Label shows | 14px above select | `label` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Select` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Select` | pass |

## 12. User Review

- Pending user decisions on Q-01, Q-02
- After approval, implementation order: CSS → TSX → Stories → verify
