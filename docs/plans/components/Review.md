---
kind: component
component: Review
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/w3qN4x9T49Vq6CsKEt1Dq6/testing-Airbnb-UI-Kit--Community---Copy-?node-id=234-2300&m=dev
facts_complete: true
open_questions: 0
---

# Review Implementation Plan

## 1. Request and Rules

- **Request:** Implement the Review component from Figma with 2 variants (Review, Review Scale).
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `w3qN4x9T49Vq6CsKEt1Dq6`, node `234:2300`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | User review display | New Review component | Pending |
| Variants | Review (single), Review Scale (ratings list) | `type` prop | Pending |
| Click action | Not interactive | Display only | Pending |

## 3. Existing Component and Change Scope

- **Existing:** No Review component exists
- **Change needed:** Create new component
- **Files to create:**
  - `src/components/Review/Review.tsx`
  - `src/components/Review/Review.css`
  - `src/components/Review/Review.stories.tsx`
  - `src/components/Review/index.ts`

## 4. Nested Parts

No nested Figma instances. Review is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — review is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | Type | Size | Key features | Status |
|---|---|---|---|---|---|
| 223:1533: Review | read | review | 567×102 | Avatar, name, date, comment | confirmed |
| 225:1585: Review Scale | read | scale | 309×196 | Category ratings with progress bars | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Name text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Date text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | |
| Comment text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Category label | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Score text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Progress bar fill | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Progress bar background | #D3D3D3 | neutral-04 | border-strong | `var(--color-border-strong)` | ✓ | Q-01 resolved |

**Q-01:** Progress bar background #D3D3D3 (neutral-04) has no semantic role. Options:
- (A) Use `--color-border-strong` (#C2C2C2) — slightly darker
- (B) Use `--color-text-disabled` (#C2C2C2) — same value, different semantics
- (C) Add new semantic token --color-progress-bg

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Avatar | Figma SVG (ellipse) | 40×40 | Review variant | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Name | Body Copy/16pt Semibold | 16px, weight 590 | --text-type-body-copy-16pt-semibold | ✓ |
| Date | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |
| Comment | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |
| Category label | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |
| Score | Body Copy/12pt Semibold | 12px, weight 590 | — | needs token or inline |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `type` | Figma variant | `"review" \| "scale"` | selects layout | pending |
| `avatar` | Review avatar | `ReactNode?` | optional avatar | pending |
| `name` | Reviewer name | `string?` | shown in review | pending |
| `date` | Review date | `string?` | shown in review | pending |
| `comment` | Review text | `string?` | shown in review | pending |
| `ratings` | Scale ratings | `Rating[]?` | array of {label, score} | pending |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Progress bar background #D3D3D3 has no semantic role | (A) Use --color-border-strong, (B) Use --color-text-disabled, (C) Add new token | Use --color-border-strong (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Review variant renders | Avatar, name, date, comment | Storybook | screenshot |
| Scale variant renders | Category ratings with bars | Storybook | screenshot |
| Progress bar | Correct width based on score | Computed style | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Review` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Review` | pass |

## 12. User Review

- Pending user decision on Q-01
- After approval, implementation order: CSS → TSX → Stories → verify
