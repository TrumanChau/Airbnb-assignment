---
kind: component
component: FaqSection
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=35-1850&m=dev
facts_complete: true
open_questions: 2
---

# FAQ Section Implementation Plan

## 1. Request and Rules

- **Request:** Implement the FAQ / Desktop layout from Figma (1440×806)
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `35:1850`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | FAQ page section with title and accordion list | Reusable section component or full page? | Pending Q-01 |
| Layout | Two-column: title left, accordions right | CSS Grid or Flexbox | Pending |
| Nested parts | Uses Accordion component structure | Import and render Accordion | Pending |

## 3. Existing Component and Change Scope

- **Existing:** No FaqSection component exists
- **Related:** Accordion component already implemented
- **Change needed:** Create new FaqSection component
- **Files to create:**
  - `src/components/FaqSection/FaqSection.tsx`
  - `src/components/FaqSection/FaqSection.css`
  - `src/components/FaqSection/FaqSection.stories.tsx`
  - `src/components/FaqSection/index.ts`

## 4. Nested Parts

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Accordion (5 instances) | Accordion | — | all | `Accordion { items, size, align }` | ask |

The Figma shows 5 Accordion items. Each has the same structure as the existing Accordion component. Should we:
- Use the existing Accordion component with multiple items?
- Create individual Accordion items?

## 5. Figma Layout

| Element | Position | Size | Notes |
|---|---|---|---|
| Root | 0,0 | 1440×806 | Background #F7F7F7 |
| Title section | 80,64 | ~334×auto | Left column |
| Title text | — | — | 64px font, "Your questions, answered" |
| Subtitle | — | — | 22px, with "Help Center" link |
| Accordion list | calc(50%+10px),97 | ~628×auto | Right column, 5 accordions |

## 6. Color / Alpha / Token Mapping

| Element | Figma value | primitive | semantic | CSS value | Match |
|---|---|---|---|---|---|
| Root background | #F7F7F7 | neutral-01 | surface | `var(--color-surface)` | ✓ |
| Title text | #222222 | shade-02 | text | `var(--color-text)` | ✓ |
| Subtitle text | #222222 | shade-02 | text | `var(--color-text)` | ✓ |
| Accordion title | #222222 | shade-02 | text | `var(--color-text)` | ✓ |
| Accordion content | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ |
| Divider | #D3D3D3 | neutral-04 | border-strong | `var(--color-border-strong)` | ✓ |

## 7. Typography

| Element | Figma style | Token | Notes |
|---|---|---|---|
| Main title | 64px, SF Pro Medium | needs new token | Q-02 |
| Subtitle | 22px, SF Pro Light/Regular | `--text-type-body-copy-18pt-semibold`? | close match |
| Accordion title | 22px, SF Pro Regular | `--text-title` (20px) | closest existing |
| Accordion content | 18px, SF Pro Regular | — | needs token or inline |

**Q-02:** Main title is 64px but no token exists. Options:
- (A) Use inline `font-size: 64px` (breaks token rule)
- (B) Add new token `--text-display-1: 64px`
- (C) Use closest existing token

## 8. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `title` | main heading | `string` | "Your questions, answered" | pending |
| `subtitle` | description | `ReactNode` | text with link | pending |
| `items` | accordion items | `AccordionItem[]` | passed to Accordion | pending |
| `className` | styling | `string` | additional classes | ✓ standard |

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Is this a reusable section component or a full page? | (A) Section component (embeddable), (B) Full page (route) | unanswered | open |
| Q-02 | Main title 64px has no token | (A) Inline 64px, (B) Add --text-display-1 token, (C) Use closest existing | unanswered | open |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Layout | Two-column, correct positions | Computed style | screenshot |
| Title font | 64px or token | Computed style | screenshot |
| Accordion integration | Renders correctly | Storybook | screenshot |
| Background | #F7F7F7 | Computed style | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check FaqSection` | pass |

## 11. User Review

- Pending user decisions on Q-01, Q-02
- After approval, implementation order: CSS → TSX → Stories → verify
