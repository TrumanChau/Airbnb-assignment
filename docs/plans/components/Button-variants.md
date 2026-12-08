---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button Variants Update Plan

## 1. Request and Rules

- **Request:** Update all 4 Button variants (Primary, Secondary, Tertiary, Links) to match Figma designs.
- **Rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma:** File `asKVROx6QckpsQ6M5FmsVB`, nodes 238:2153, 238:2188, 238:2256, 238:2309
- **Tokens:** `src/tokens/tokens.css`

## 2. Component Role and AI Interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | 4 button variants with distinct visual styles | Update existing Button component | Pending |
| Primary | Gradient backgrounds, white text | Already implemented with gradients | ✓ existing |
| Secondary | Solid background, border, dark text | Update to match Figma | Pending |
| Tertiary | No background, no border, dark text | Update to match Figma | Pending |
| Links | Text-only, underlined, link color | New variant or separate component | Pending Q-01 |

## 3. Existing Component and Change Scope

- **Existing:** `src/components/Button/Button.tsx` — has primary, secondary, outline, tertiary variants
- **Current state:**
  - Primary: gradient backgrounds (already matches Figma)
  - Secondary: basic solid background
  - Tertiary: basic transparent background
  - Outline: exists but not in Figma request
- **Change needed:** Update Secondary, Tertiary to match Figma; add Links variant
- **Files to change:**
  - `src/components/Button/Button.tsx` — add Links variant
  - `src/components/Button/Button.css` — update Secondary, Tertiary, add Links styles
  - `src/components/Button/Button.stories.tsx` — add Links story

## 4. Nested Parts

No nested Figma instances. Button is standalone.

| Figma instance | Original component | Figma variant | Found in variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (none) | — | — | — | none — button is standalone | confirmed |

## 5. Figma Variants

| Figma node / combo | Evidence | Variant | Key features | Status |
|---|---|---|---|---|
| 238:2153: Primary Buttons | read | primary | Gradient backgrounds, white text, all states | ✓ implemented |
| 238:2188: Secondary Buttons | read | secondary | Solid background, border, dark text | pending |
| 238:2256: Tertiary Buttons | read | tertiary | No background, no border, dark text | pending |
| 238:2309: Links | read | link | Text-only, underlined, link color | pending |

## 6. Color / Alpha / Token Mapping

### Primary (already implemented)
| Element / state | Figma value | Token | Match |
|---|---|---|---|
| Default bg | gradient | --gradient-primary-buttons-5/6 | ✓ |
| Text | #FFFFFF | --color-on-primary | ✓ |
| Disabled bg | #DDDDDD | --color-border | ✓ |

### Secondary (to update)
| Element / state | Figma value | Token | Match |
|---|---|---|---|
| Background | #FFFFFF | --color-surface-raised | ✓ |
| Border | #DDDDDD | --color-border | ✓ |
| Text | #222222 | --color-text | ✓ |
| Hover border | #222222 | --color-text | ✓ |

### Tertiary (to update)
| Element / state | Figma value | Token | Match |
|---|---|---|---|
| Background | transparent | — | ✓ |
| Border | transparent | — | ✓ |
| Text | #222222 | --color-text | ✓ |
| Hover text | #222222 | --color-text | ✓ |

### Links (to add)
| Element / state | Figma value | Token | Match |
|---|---|---|---|
| Text | #004CC4 | --color-link | ✓ |
| Hover text | #004CC4 | --color-link | ✓ |
| Underline | yes | — | ✓ |

## 7. Icons / Assets

No icons in the base Figma designs for these variants.

## 8. Typography

| Variant | Figma style | Size | Token | Notes |
|---|---|---|---|---|
| Primary | Body Copy/16pt Semibold | 16px | --text-type-body-copy-16pt-semibold | ✓ |
| Secondary | Body Copy/16pt Semibold | 16px | --text-type-body-copy-16pt-semibold | ✓ |
| Tertiary | Body Copy/16pt Semibold | 16px | --text-type-body-copy-16pt-semibold | ✓ |
| Links | Body Copy/12pt Semibold Underlined | 12px | --text-type-body-copy-12pt-semibold | ✓ |

## 9. Public API

| prop / event | Reason | Default / values | Behavior | User confirm |
|---|---|---|---|---|
| `variant` | existing | `"primary" \| "secondary" \| "tertiary" \| "link"` | add "link" variant | pending |
| `size` | existing | `"l" \| "m" \| "s"` | visual size | ✓ existing |
| `loading` | existing | `boolean`, default `false` | loading state | ✓ existing |
| `disabled` | existing | `boolean`, default `false` | disabled state | ✓ existing |

## 10. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Should Links be a Button variant or separate Link component? | (A) Add as Button variant="link", (B) Create separate Link component | Add as Button variant (chosen in chat) | resolved |

## 11. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Primary variant | Gradient backgrounds | Computed style | screenshot |
| Secondary variant | White bg, border, dark text | Computed style | screenshot |
| Tertiary variant | Transparent bg, dark text | Computed style | screenshot |
| Links variant | Link color, underlined | Computed style | screenshot |
| All states | Hover, Focus, Disabled, Loading | CSS pseudo-classes | test |
| Typecheck | no errors | `pnpm typecheck` | pass |
| ai:check | no lint errors | `pnpm ai:check Button` | pass |
| ai:verify | stories render+play | `pnpm ai:verify Button` | pass |

## 12. User Review

- No open questions
- After approval, implementation order: CSS → TSX → Stories → verify
