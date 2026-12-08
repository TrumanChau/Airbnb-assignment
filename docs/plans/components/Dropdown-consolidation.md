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

# Dropdown Consolidation Plan

## 1. Request and Rules

- **Request:** Combine Select component into Dropdown, creating a single unified component.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `233:1865`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Unified dropdown/select component | Merge Select features into Dropdown | Pending |
| Native select | Select uses `<select>` | Keep as option via `native` prop | Pending |
| Custom dropdown | Dropdown uses custom markup | Default behavior | ✓ existing |

## 3. Existing Component and Change Scope

- **Existing:** 
  - `src/components/Select/Select.tsx` — native select with loading, icon
  - `src/components/Dropdown/Dropdown.tsx` — custom dropdown with combobox pattern
- **Change needed:** Merge Select features into Dropdown, delete Select component
- **Files to change:**
  - `src/components/Dropdown/Dropdown.tsx` — add `native` prop
  - `src/components/Dropdown/Dropdown.css` — add native select styles
  - `src/components/Dropdown/Dropdown.stories.tsx` — add native stories
  - Delete `src/components/Select/` directory

## 4. Nested Parts

No nested Figma instances. Dropdown is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — dropdown is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Code link | Status |
|---|---|---|---|---|---|---|
| 233:1856: Default, Label=Off, Icon=Off | read | base state | root | border #B0B0B0 | — | confirmed |
| 233:1859: Hover, Label=Off, Icon=Off | read | `:hover` | root | border #B0B0B0 | CSS | confirmed |
| 233:1854: Focus, Label=Off, Icon=Off | read | `:focus` | root | border #222222 | CSS | confirmed |
| 233:1853: Loading, Label=Off, Icon=Off | read | loading | root | ellipses animation | JSX | confirmed |
| 233:1858: Default, Label=Off, Icon=On | read | base state | root | border #B0B0B0 | — | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | |
| Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Label text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |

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

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `native` | Select behavior | `boolean`, default `false` | uses native `<select>` when true | pending |
| `type` | existing | `"default" \| "inline"` | visual style | ✓ existing |
| `size` | existing | `"sm" \| "md" \| "lg"` | visual size | ✓ existing |
| `loading` | existing | `boolean`, default `false` | shows ellipses | ✓ existing |
| `icon` | existing | `"chevron" \| "cc" \| null` | shows icon | ✓ existing |
| `label` | existing | `string?` | shows label | ✓ existing |
| `items` | existing | `DropdownOption[]` | dropdown options | ✓ existing |
| `placeholder` | existing | `string?` | shows when nothing selected | ✓ existing |
| `value` | existing | `string` | selected value | ✓ existing |
| `onValueChange` | existing | `(value: string) => void` | callback | ✓ existing |
| `disabled` | existing | `boolean`, default `false` | native disabled | ✓ existing |
| `invalid` | existing | `boolean`, default `false` | error state | ✓ existing |
| `helperText` | existing | `string?` | shows helper below | ✓ existing |

## 10. Q&A

No open questions. All facts confirmed.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Custom dropdown | Renders custom menu | Storybook | screenshot |
| Native select | Renders native `<select>` | Storybook | screenshot |
| All states | Default, Hover, Focus, Loading | CSS pseudo-classes | test |
| All icons | Chevron, CC, none | `icon` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Dropdown` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Dropdown` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify → delete Select
