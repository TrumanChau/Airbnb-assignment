---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card Types Update Plan

## 1. Request and Rules

- **Request:** Add 5 new card types (Sleep, Reservation, Reservation Confirmation, Discount, Map) to existing Card component.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, node `238:2378`, read 2026-11-19, cached
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | 6 card types for different use cases | Add `type` prop to existing Card | Pending |
| Default Card | Already implemented | Keep as-is | ✓ existing |
| Sleep Card | Smaller height, bed info | Add sleep-specific props | Pending |
| Reservation Card | Price breakdown, gradient overlay | Add reservation-specific props | Pending |
| Reservation Confirmation | Booking details, host info | Add confirmation-specific props | Pending |
| Discount Card | Discount badge, strikethrough price | Add discount-specific props | Pending |
| Map Card | Map image, location, dates | Add map-specific props | Pending |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Card/Card.tsx` — Default Card implemented
- **Current props:** image, title, subtitle, dates, price, priceUnit, rating, favorite, onFavorite
- **Change needed:** Add `type` prop, add type-specific props, update CSS
- **Files to change:**
  - `src/components/Card/Card.tsx` — add type prop and type-specific rendering
  - `src/components/Card/Card.css` — add styles for each card type
  - `src/components/Card/Card.stories.tsx` — add stories for each card type

## 4. Nested Parts

No nested Figma instances. All icons are drawn inside this part.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — card is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | Type | Size | Key features | Status |
|---|---|---|---|---|---|
| 238:2494: Default Card | read | default | 303×387 | Image, heart, location, price, rating | ✓ implemented |
| 238:2379: Sleep Card | read | sleep | 319×268 | Image, heart, bed info, price | pending |
| 238:2383: Reservation Card | read | reservation | 373×532 | Gradient overlay, price breakdown, dates, rating | pending |
| 238:2420: Reservation Confirmation | read | confirmation | 477×509 | Image, booking details, host info, price | pending |
| 238:2461: Discount Card | read | discount | 324×429 | Discount badge, strikethrough price, total | pending |
| 238:2517: Map Card | read | map | 327×289 | Map image, location, dates, price | pending |

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | primitive | semantic | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder | #B0B0B0 | neutral-06 | text-disabled | `var(--color-text-disabled)` | ✓ | Previously resolved |
| Secondary text | #5E5E5E | neutral-08 | text-secondary | `var(--color-text-secondary)` | ✓ | Previously resolved |
| Primary text | #222222 | shade-02 | text | `var(--color-text)` | ✓ | |
| Border | #DDDDDD | neutral-03 | border | `var(--color-border)` | ✓ | |
| Success/discount | #008A05 | discounts | success | `var(--color-success)` | ✓ | |
| On primary | #FFFFFF | shade-01 | on-primary | `var(--color-on-primary)` | ✓ | |
| Gradient overlay | gradient | — | — | `var(--gradient-card-1)` | ✓ | Reservation Card only |

## 7. Icons / Assets

| Asset | Source | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| Heart | Figma SVG | 24×24, #222222 @ 30% | all variants | ✓ |
| Star | Figma SVG | 16×16, #222222 | all variants | ✓ |
| Ellipses | Figma SVG | 49×6 | Default, Sleep | ✓ |
| Line 16 | Figma SVG | 57×2, #717171 | Reservation, Discount | ✓ |
| Gradient | CSS token | — | Reservation Card | ✓ |

## 8. Typography

| Element | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Title | Body Copy/16pt Semibold | 16px, weight 590 | --text-type-body-copy-16pt-semibold | ✓ |
| Subtitle | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |
| Price | Body Copy/14pt Semibold | 14px, weight 590 | --text-type-body-copy-14pt-semibold | ✓ |
| Secondary text | Body Copy/14pt Regular | 14px, weight 400 | --text-type-body-copy-14pt-regular | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `type` | Figma card type | `"default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map"` | selects layout | pending |
| `image` | existing | `string?` | image URL | ✓ existing |
| `title` | existing | `string?` | location/title | ✓ existing |
| `subtitle` | existing | `string?` | subtitle text | ✓ existing |
| `dates` | existing | `string?` | date range | ✓ existing |
| `price` | existing | `string?` | price text | ✓ existing |
| `originalPrice` | Discount/Reservation | `string?` | strikethrough price | pending |
| `totalPrice` | Discount/Reservation | `string?` | total price text | pending |
| `rating` | existing | `number?` | star rating | ✓ existing |
| `reviews` | Reservation/Confirmation | `string?` | review count | pending |
| `beds` | Sleep | `string?` | bed info | pending |
| `host` | Confirmation | `string?` | host name | pending |
| `favorite` | existing | `boolean` | favorite state | ✓ existing |
| `onFavorite` | existing | `() => void` | favorite callback | ✓ existing |

## 10. Q&A

No open questions. All color mappings previously resolved.

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default card | Image, heart, location, price, rating | Storybook | screenshot |
| Sleep card | Image, heart, bed info, price | Storybook | screenshot |
| Reservation card | Gradient overlay, price breakdown, dates | Storybook | screenshot |
| Confirmation card | Image, booking details, host info | Storybook | screenshot |
| Discount card | Discount badge, strikethrough price | Storybook | screenshot |
| Map card | Map image, location, dates | Storybook | screenshot |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Card` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Card` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
