---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=229-2214&m=dev
facts_complete: true
open_questions: 0
---

# Tabs — Underline Variant Implementation Plan

## 1. Request and Rules

- **Request:** Add "underline" variant to existing Tabs component to match Figma "Underline Tabs" design with icon support and all states (Default, Hover, Pressed, Focus).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `229:2214`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Tab navigation with icon above label | Add "underline" variant to existing Tabs | Pending Q-01 |
| Click action | Click tab to select | Existing Tabs behavior | ✓ existing |
| Keyboard | Arrow keys to navigate | Existing roving tabindex | ✓ existing |
| States | Default, Hover, Pressed, Focus | CSS pseudo-classes | Pending |
| Icon | Optional icon above label | `icon` prop on TabItem | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Tabs/Tabs.tsx` — has "line" and "contained" variants
- **Current styles:** Line variant uses primary color underline, contained uses filled background
- **Change needed:** Add "underline" variant with icon support, different colors, thicker underline
- **Files to change:**
  - `src/components/Tabs/Tabs.tsx` — add "underline" to TabsVariant, add icon support to TabItem
  - `src/components/Tabs/Tabs.css` — add .ds-tabs--underline styles
  - `src/components/Tabs/Tabs.stories.tsx` — add Underline story

## 4. Nested Parts

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Dome (235:1804) | unknown | — | Icon=On variants | ? | Q-02 |

The "Dome" icon appears in Icon=On variants. It's a 24×24 home/building icon. Need to clarify what icon to use.

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Icon | Code link | Status |
|---|---|---|---|---|---|---|---|
| 150:2355: Default, Line=On, Icon=On | read | base state (selected) | root | text #222222, line #222222 | home icon | — | confirmed |
| 229:2085: Default, Line=On, Icon=Off | read | base state (selected, no icon) | root | text #222222, line #222222 | none | — | confirmed |
| 225:1692: Default, Line=Off, Icon=On | read | base state (unselected) | root | text #717171, no line | home icon | — | confirmed |
| 229:2086: Default, Line=Off, Icon=Off | read | base state (unselected, no icon) | root | text #717171, no line | none | — | confirmed |
| 225:1728: Hover, Line=On, Icon=On | read | `:hover` (selected) | root | text #222222, line #D3D3D3 | home icon | CSS | confirmed |
| 229:2087: Hover, Line=On, Icon=Off | read | `:hover` (selected) | root | text #B0B0B0, line #B0B0B0 | none | CSS | confirmed |
| 225:1727: Hover, Line=Off, Icon=On | read | `:hover` (unselected) | root | text #717171, no line | home icon | CSS | confirmed |
| 229:2084: Hover, Line=Off, Icon=Off | read | `:hover` (unselected) | root | text #B0B0B0, no line | none | CSS | confirmed |
| 229:1866: Pressed, Line=On, Icon=On | read | `:active` (selected) | root | text #222222, line #D3D3D3 | home icon | CSS | confirmed |
| 225:1762: Focus, Line=On, Icon=On | read | `:focus-visible` | root | border #222222, inner #D3D3D3 | home icon | CSS | confirmed |

**State logic:**
- Default selected (Line=On): text #222222, underline #222222
- Default unselected (Line=Off): text #717171, no underline
- Hover selected: text #222222 (with icon) or #B0B0B0 (no icon), underline #D3D3D3 or #B0B0B0
- Hover unselected: text #717171 (with icon) or #B0B0B0 (no icon)
- Pressed: same as hover
- Focus: border #222222 around tab, inner border #D3D3D3

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Selected text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Unselected text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Hover text (no icon) | #B0B0B0 | neutral-06 | ? | needs mapping | ? | Q-03 |
| Selected underline | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Hover underline | #D3D3D3 | neutral-04 | ? | needs mapping | ? | Q-03 |
| Hover underline (no icon) | #B0B0B0 | neutral-06 | ? | needs mapping | ? | Q-03 |
| Focus border | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Focus inner border | #D3D3D3 | neutral-04 | ? | needs mapping | ? | Q-03 |

**Q-03:** Colors #B0B0B0 (neutral-06) and #D3D3D3 (neutral-04) have no semantic roles. Options:
- (A) Use `--color-text-disabled` (#C2C2C2) for #B0B0B0 and `--color-border` (#DDDDDD) for #D3D3D3
- (B) Use `--color-border-strong` (#C2C2C2) for both
- (C) Add new semantic tokens

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Dome (home icon) | Figma SVG | 24×24, #222222 | Icon=On variants | Q-02 |

**Q-02:** The "Dome" icon is a home/building icon. Options:
- (A) Use this specific home icon for all tabs with icons
- (B) Allow custom icon per tab via `icon` prop (ReactNode)
- (C) Skip icon support for now

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Tab label (selected) | Body Copy/14pt Semibold | 14px, weight 590 | --text-type-body-copy-14pt-semibold | ✓ |
| Tab label (unselected) | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `variant` | existing | `"line" \| "contained" \| "underline"` | add underline variant | — | pending |
| `items` | existing | `TabItem[]` | add icon field | — | pending |
| `items[].icon` | Figma Icon=On | `ReactNode?` | optional icon above label | — | pending |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Add "underline" as Tabs variant or new component? | (A) Add to existing Tabs, (B) Create UnderlineTabs component | Add to existing Tabs (chosen in chat) | resolved |
| Q-02 | What icon to use for tabs? | (A) Use home icon, (B) Allow custom icon per tab, (C) Skip icons | Allow custom icon per tab via icon prop (chosen in chat) | resolved |
| Q-03 | Colors #B0B0B0 and #D3D3D3 have no semantic roles | (A) Use existing tokens, (B) Add new tokens | Use existing tokens (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Underline variant renders | Correct styles | Storybook | screenshot |
| Selected state | Text #222222, underline #222222 | Computed style | screenshot |
| Unselected state | Text #717171, no underline | Computed style | screenshot |
| Hover state | Correct color changes | `:hover` | test |
| Focus state | Border around tab | Tab key | test |
| Icon support | Icon above label | `icon` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Tabs` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Tabs` | pass |

## 12. User Review

- Pending user decisions on Q-01, Q-02, Q-03
- After approval, implementation order: CSS → TSX → Stories → verify
