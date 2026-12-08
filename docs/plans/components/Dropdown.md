---
kind: component
component: Dropdown
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev
facts_complete: true
open_questions: 0
---

# Dropdown Update Plan

## 1. Request and Rules

- **Request:** Update existing Dropdown component to match Figma "Drop Down" design with Loading state and CC icon option.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `233:1865`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Dropdown selector with loading state | Update existing Dropdown component | Pending |
| Click action | Click to open dropdown | Existing behavior | ✓ existing |
| Keyboard | Arrow keys, Enter, Escape | Existing combobox pattern | ✓ existing |
| States | Default, Hover, Focus, Loading | Add Loading state | Pending |
| Icons | Chevron (default), CC icon (credit card) | Add icon prop | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Dropdown/Dropdown.tsx` — full-featured dropdown with combobox pattern
- **Current features:** type (default/inline), size (sm/md/lg), label, items, placeholder, helperText, invalid, disabled
- **Change needed:** Add Loading state with ellipses animation, add CC icon option
- **Files to change:**
  - `src/components/Dropdown/Dropdown.tsx` — add loading prop, icon prop
  - `src/components/Dropdown/Dropdown.css` — add loading styles, update border color
  - `src/components/Dropdown/Dropdown.stories.tsx` — add Loading and CC icon stories

## 4. Nested Parts

No nested Figma instances. All icons are drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — dropdown is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Icon | Code link | Status |
|---|---|---|---|---|---|---|---|
| 233:1856: Default, Label=Off, Icon=Off | read | base state | root | border #B0B0B0 | chevron | — | confirmed |
| 233:1859: Hover, Label=Off, Icon=Off | read | `:hover` | root | border #B0B0B0 | chevron | CSS | confirmed |
| 233:1854: Focus, Label=Off, Icon=Off | read | `:focus` | root | border #222222 | chevron | CSS | confirmed |
| 233:1853: Loading, Label=Off, Icon=Off | read | loading | root | ellipses animation | none | JSX | confirmed |
| 233:1858: Default, Label=Off, Icon=On | read | base state | root | border #B0B0B0 | CC icon | — | confirmed |

**State logic:**
- Default: border #B0B0B0 (needs mapping)
- Hover: border #B0B0B0 (same as default)
- Focus: border #222222 (--color-text)
- Loading: shows ellipses animation, disables interaction

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Label text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |

**Q-01:** Default border #B0B0B0 (neutral-06) has no semantic role. Options:
- (A) Use `--color-text-disabled` (#C2C2C2) — slightly lighter
- (B) Use `--color-border-strong` (#C2C2C2) — same value, different semantics
- (C) Add new semantic token --color-dropdown-border

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Chevron (down) | Figma SVG | 16×16, #222222 | all variants | ✓ |
| CC icon | Figma SVG | 42×31, #B0B0B0 | Icon=On variants | ✓ |
| Ellipses (loading) | Figma SVG | 36×8, 3 circles | Loading variants | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Input text | Body Copy/16pt Regular | 16px | --text-type-body-copy-16pt-regular | ✓ |
| Label | — | 14px | --text-type-body-copy-14pt-regular | inferred |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `loading` | Figma Loading state | `boolean`, default `false` | shows ellipses, disables interaction | Tab skips when loading | pending |
| `icon` | Figma Icon=on | `"chevron" \| "cc" \| null`, default `"chevron"` | shows icon inside dropdown | — | pending |
| `label` | existing | `string?` | shows label above dropdown | — | ✓ existing |
| `items` | existing | `DropdownOption[]` | dropdown options | — | ✓ existing |
| `placeholder` | existing | `string?` | shows when nothing selected | — | ✓ existing |
| `value` | existing | `string` | selected value | — | ✓ existing |
| `onValueChange` | existing | `(value: string) => void` | callback | — | ✓ existing |
| `disabled` | existing | `boolean`, default `false` | native disabled | Tab skips | ✓ existing |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Default border #B0B0B0 token mapping | (A) Use --color-text-disabled, (B) Use --color-border-strong, (C) Add new token | Use --color-text-disabled (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | Border #B0B0B0 or mapped token | Computed style | screenshot |
| Focus state | Border #222222 | Tab key | test |
| Hover state | Border unchanged | `:hover` | test |
| Loading state | Ellipses visible, no interaction | `loading` prop | screenshot |
| Chevron icon | 16×16 inside dropdown | default | screenshot |
| CC icon | 42×31 inside dropdown | `icon="cc"` | screenshot |
| Label shows | 14px above dropdown | `label` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Dropdown` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Dropdown` | pass |

## 12. User Review

- Pending user decision on Q-01
- After approval, implementation order: CSS → TSX → Stories → verify
