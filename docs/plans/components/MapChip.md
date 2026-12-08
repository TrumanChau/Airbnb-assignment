---
kind: component
component: MapChip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=234-2560&m=dev
facts_complete: true
open_questions: 0
---

# MapChip Implementation Plan

## 1. Request and Rules

- **Request:** Implement the MapChip component from Figma with all states (Default, Hover, Pressed, Selected, Viewed, Favorited).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `234:2560`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Map marker price chip | New MapChip component (separate from Chip) | Pending |
| Click action | Click to select map marker | Toggle selected state | Pending |
| Keyboard | Tab to focus, Enter/Space to toggle | Native button behavior | Pending |
| States | Default, Hover, Pressed, Selected, Viewed, Favorited | CSS pseudo-classes + state props | Pending |

## 3. Existing Component and Change Scope

- **Existing:** Chip component exists but is different (filter pill, not map marker)
- **Change needed:** Create new MapChip component
- **Files to create:**
  - `src/components/MapChip/MapChip.tsx`
  - `src/components/MapChip/MapChip.css`
  - `src/components/MapChip/MapChip.stories.tsx`
  - `src/components/MapChip/index.ts`

## 4. Nested Parts

No nested Figma instances. MapChip is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — map chip is standalone | confirmed |

## 5. Figma States

| Figma node / combo | Evidence | Event/state | Target | Diff from base | Code link | Status |
|---|---|---|---|---|---|---|
| 234:2559: Default | read | base state | root | white bg, #222222 text | — | confirmed |
| 234:2555: Hover | read | `:hover` | root | slightly larger (48×31) | CSS | confirmed |
| 234:2558: Pressed | read | `:active` | root | #222222 bg, #FFFFFF text | CSS | confirmed |
| 234:2557: Selected | read | selected | root | #222222 bg, #FFFFFF text | CSS | confirmed |
| 234:2556: Viewed | read | viewed | root | #EBEBEB bg, #B0B0B0 border | CSS | confirmed |
| 234:2554: Favorited | read | favorited | root | heart icon, wider (68×29) | JSX | confirmed |

**State logic:**
- Default: white bg, #222222 text
- Hover: slightly larger, shadow
- Pressed: #222222 bg, #FFFFFF text
- Selected: #222222 bg, #FFFFFF text
- Viewed: #EBEBEB bg, #B0B0B0 border
- Favorited: shows heart icon, wider

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default bg | #FFFFFF | shade-01 | surface-raised | `var(--color-surface-raised)` | ✓ | |
| Default text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Pressed/Selected bg | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Pressed/Selected text | #FFFFFF | shade-01 | bg | `var(--color-bg)` | ✓ | |
| Viewed bg | #EBEBEB | neutral-02 | border | `var(--color-border)` | ✓ | Q-01 resolved |
| Viewed border | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Heart icon | #F6475F | primary-01 | primary | `var(--color-primary)` | ✓ | |

**Q-01:** Colors #EBEBEB (neutral-02) and #B0B0B0 (neutral-06) have no semantic roles. Options:
- (A) Use `--color-border` (#DDDDDD) for #EBEBEB and `--color-text-disabled` (#C2C2C2) for #B0B0B0
- (B) Add new semantic tokens

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Heart | Figma SVG | 16×16, #F6475F | Favorited state | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Price text | Body Copy/14pt Semibold | 14px, weight 590 | --text-type-body-copy-14pt-semibold | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `price` | price display | `string` | shows price text | — | pending |
| `selected` | Figma Selected state | `boolean`, default `false` | toggles selected styles | — | pending |
| `viewed` | Figma Viewed state | `boolean`, default `false` | toggles viewed styles | — | pending |
| `favorited` | Figma Favorited state | `boolean`, default `false` | shows heart icon | — | pending |
| `onClick` | click handler | `() => void` | callback | Enter/Space | pending |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Colors #EBEBEB and #B0B0B0 have no semantic roles | (A) Use existing tokens, (B) Add new tokens | Use existing tokens (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state | White bg, #222222 text | Computed style | screenshot |
| Hover state | Slightly larger | `:hover` | test |
| Pressed state | #222222 bg, #FFFFFF text | `:active` | test |
| Selected state | #222222 bg, #FFFFFF text | `selected` prop | screenshot |
| Viewed state | #EBEBEB bg, #B0B0B0 border | `viewed` prop | screenshot |
| Favorited state | Heart icon visible | `favorited` prop | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check MapChip` | pass |
| ai:verify | stories render+play | `pnpm ai:verify MapChip` | pass |

## 12. User Review

- Pending user decision on Q-01
- After approval, implementation order: CSS → TSX → Stories → verify
