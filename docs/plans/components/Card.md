---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card Implementation Plan

## 1. Request and Rules

- **Request:** Implement the Card component from Figma with all 6 card types (Default, Sleep, Reservation, Reservation Confirmation, Discount, Map). Update styles and Storybook.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `238:2378`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css` (gradient-card-1 added)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Listing card with image, favorite button, location, price, rating | Extend existing Card to support Airbnb-style layout | Pending |
| Click action | Not specified in Figma | Card is clickable (link to listing) | Pending |
| Keyboard | Not specified | Tab to card, Enter activates | Pending |
| Card types | 6 variants in Figma | Use `type` prop to switch layouts | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Card/Card.tsx` — simple container with border/shadow
- **Current styles:** Basic card with padding, border, shadow-sm
- **Change needed:** Major redesign to match Figma (image area, favorite button, content layout)
- **Files to change:**
  - `src/components/Card/Card.tsx` — add type prop, image section, favorite button, content structure
  - `src/components/Card/Card.css` — update styles for image, content areas, card types
  - `src/components/Card/Card.stories.tsx` — add stories for all 6 card types
- **Impact:** Visual redesign; existing simple Card usage may need updates

## 4. Nested Parts

No nested Figma instances. All icons (heart, star, ellipses) are drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — card is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | Type | Size | Key features | Status |
|---|---|---|---|---|---|
| 238:2494: Default Card | read | default | 303×387 | Image, heart, location, dates, price, rating, ellipses | confirmed |
| 238:2379: Sleep Card | read | sleep | 319×268 | Image, heart, sleep info (beds, guests) | confirmed |
| 238:2383: Reservation Card | read | reservation | 373×532 | Image, gradient overlay, price breakdown, dates, rating | confirmed |
| 238:2420: Reservation Confirmation Card | read | confirmation | 477×509 | Image, booking details, host info, price breakdown | confirmed |
| 238:2461: Discount Card | read | discount | 324×429 | Image, heart, discount badge, price with strikethrough | confirmed |
| 238:2517: Map Card | read | map | 327×289 | Map image, heart, location, dates, price | confirmed |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Q-01 resolved |
| Primary text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | titles, prices |
| Secondary text | #5E5E5E | neutral-08 | text-secondary | `var(--color-text-secondary)` | ✓ | Q-02 resolved |
| Tertiary text | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | dates, details |
| Success/discount | #008A05 | discounts | success | `var(--color-success)` | ✓ | discount amounts |
| Border | #DDDDDD | neutral-03 | border | `var(--color-border)` | ✓ | dividers |
| Border strong | #717171 | neutral-07 | text-secondary | `var(--color-text-secondary)` | ✓ | strikethrough |
| On primary | #FFFFFF | shade-01 | on-primary | `var(--color-on-primary)` | ✓ | text on gradient |
| Heart icon | #222222 @ 30% | shade-02 | — | inline SVG | ✓ | favorite button |

**Q-01:** Image placeholder #B0B0B0 (neutral-06) has no semantic role. Options:
- (A) Use `--color-border-strong` (neutral-05 = #C2C2C2) — slightly darker
- (B) Use `--color-text-disabled` (neutral-05 = #C2C2C2) — same value, semantic match
- (C) Add new semantic token for image placeholder

**Q-02:** Secondary text #5E5E5E (neutral-08) has no semantic role. Options:
- (A) Use `--color-text-secondary` (neutral-07 = #717171) — slightly lighter
- (B) Add new semantic token --color-text-tertiary

**Q-03:** Which card type(s) should be implemented now? Options:
- (A) Default Card only (simplest, can extend later)
- (B) Default + Discount (shows price variations)
- (C) All 6 card types (full implementation)

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Heart (favorite) | Figma SVG inline | 24×24, #222222 @ 30% fill, white stroke | all variants | ✓ |
| Star (rating) | Figma SVG | 16×16, #222222 | Default, Sleep, Reservation, etc. | ✓ |
| Ellipses (carousel) | Figma SVG | 49×6, 3 circles | Default, Sleep | ✓ |
| Gradient overlay | CSS token | --gradient-card-1 | Reservation Card | ✓ |

## 8. Public API

| prop / event | Reason | Default / values | Behavior | Keyboard/disabled | User confirm |
|---|---|---|---|---|---|
| `type` | Figma card type | `"default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map"` | selects layout | — | pending |
| `image` | image source | `string` (URL) | shows image or placeholder | — | pending |
| `title` | location/title | `string` | main heading | — | pending |
| `subtitle` | secondary info | `string` | subheading | — | pending |
| `price` | price display | `string` | price text | — | pending |
| `rating` | star rating | `number` | shows star + rating | — | pending |
| `dates` | date range | `string` | date text | — | pending |
| `favorite` | favorite state | `boolean` | shows heart filled/outlined | — | pending |
| `onFavorite` | favorite click | `() => void` | callback | Enter/Space | pending |
| `onClick` | card click | `() => void` | navigates to listing | Enter | pending |
| `children` | custom content | `ReactNode` | slot for custom layouts | — | ✓ existing |

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Image placeholder #B0B0B0 has no semantic role | (A) Use --color-text-disabled, (B) Use --color-border-strong, (C) Add new token | Use --color-text-disabled (#C2C2C2) (chosen in chat) | resolved |
| Q-02 | Secondary text #5E5E5E has no semantic role | (A) Use --color-text-secondary, (B) Add new token | Use --color-text-secondary (#717171) (chosen in chat) | resolved |
| Q-03 | Which card type(s) to implement? | (A) Default only, (B) Default + Discount, (C) All 6 types | Default Card only (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Card dimensions | Match Figma (303×387 for default) | Computed style | screenshot |
| Image area | 287px height, 12px radius | Computed style | screenshot |
| Heart icon position | Top-right, 16px from edges | Computed style | screenshot |
| Text styles | 14px, correct weights | Computed style | screenshot |
| Favorite toggle | Heart fills on click | play fn() | test |
| Card click | Callback fires | play fn() | test |
| All card types | Render correctly | Matrix story | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ds:guard | no token violations | `pnpm ds:guard` | pass |
| ai:check | no lint errors | `pnpm ai:check Card` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Card` | pass |

## 11. User Review

- Pending user decisions on Q-01, Q-02, Q-03
- After approval, implementation order: CSS → TSX → Stories → verify
