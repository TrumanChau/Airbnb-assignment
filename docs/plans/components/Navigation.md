---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=235-2441&m=dev
facts_complete: true
open_questions: 0
---

# Navigation Implementation Plan

## 1. Request and Rules

- **Request:** Implement the Navigation component from Figma with 3 variants (Main, Stays, Expanded Stays).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `w3qN4x9T49Vq6CsKEt1Dq6`, node `235:2441`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Site header/navigation bar | New Navigation component | Pending |
| Variants | Main, Stays, Expanded Stays | `type` prop | Pending |
| Nested parts | Logo, Drop down, Login | Inner elements drawn inside | Pending Q-01 |

## 3. Existing Component and Change Scope

- **Existing:** No Navigation component exists
- **Change needed:** Create new component
- **Files to create:**
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
  - `src/components/Navigation/index.ts`

## 4. Nested Parts

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown | — | Main Navigation | ? | Q-01 |

The "Logo" is an image (PNG). Need to clarify how to handle it.

## 5. Figma Variants

| Figma node / combo | Evidence | Type | Size | Key features | Status |
|---|---|---|---|---|---|
| 8:297: Main Navigation | read | main | 1440×81 | Logo, search dropdown, login | confirmed |
| 235:2440: Stays Navigation | read | stays | 352×48 | Compact search bar | confirmed |
| 234:4360: Expanded Stays Navigation | read | expanded | 743×63 | Expanded search with separate fields | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Main border | #DDDDDD | neutral-03 | border | `var(--color-border)` | ✓ | |
| Dropdown border | #EBEBEB | neutral-02 | border | `var(--color-border)` | ✓ | Q-02 resolved |
| Primary text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Secondary text | #5E5E5E | neutral-08 | text-secondary | `var(--color-text-secondary)` | ✓ | Q-02 resolved |
| Stays border | #EBEBEB | neutral-02 | border | `var(--color-border)` | ✓ | Q-02 resolved |
| Expanded border | #D3D3D3 | neutral-04 | border-strong | `var(--color-border-strong)` | ✓ | Q-02 resolved |
| Expanded secondary | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |

**Q-02:** Colors #EBEBEB (neutral-02) and #5E5E5E (neutral-08) have no semantic roles. Options:
- (A) Use `--color-border` (#DDDDDD) for #EBEBEB and `--color-text-secondary` (#717171) for #5E5E5E
- (B) Add new semantic tokens

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Logo | PNG image | 102×32 | Main Navigation | Q-01 |
| Search icon | Figma SVG | 32×32 | all variants | ✓ |
| Menu icon | Figma SVG | various | Main Navigation | ✓ |
| User avatar | Figma SVG | 32×32 | Main Navigation | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Search labels | Body Copy/13pt Semibold | 13px, weight 590 | — | needs token or inline |
| Search placeholder | Body Copy/13pt Regular | 13px, weight 400 | — | needs token or inline |
| Expanded labels | Body Copy/12pt Semibold | 12px, weight 590 | — | needs token or inline |
| Expanded placeholders | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `type` | Figma variant | `"main" \| "stays" \| "expanded"` | selects layout | pending |
| `logo` | Logo image | `ReactNode?` | optional logo slot | pending |
| `onSearch` | Search callback | `() => void` | when search clicked | pending |
| `children` | Custom content | `ReactNode?` | slot for custom content | pending |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Logo nested instance is unknown (PNG image) | (A) Use img slot with src prop, (B) Use ReactNode slot, (C) Skip logo | Use ReactNode slot (chosen in chat) | resolved |
| Q-02 | Colors #EBEBEB and #5E5E5E have no semantic roles | (A) Use existing tokens, (B) Add new tokens | Use existing tokens (chosen in chat) | resolved |
| Q-03 | Which variants to implement? | (A) All 3 variants, (B) Main only, (C) Stays + Expanded only | All 3 variants (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Main variant renders | Logo, dropdown, login visible | Storybook | screenshot |
| Stays variant renders | Compact search bar | Storybook | screenshot |
| Expanded variant renders | Separate fields | Storybook | screenshot |
| Border colors | Correct per variant | Computed style | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Navigation` | pass |

## 12. User Review

- Pending user decisions on Q-01, Q-02, Q-03
- After approval, implementation order: CSS → TSX → Stories → verify
