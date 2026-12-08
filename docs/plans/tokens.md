---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/asKVROx6QckpsQ6M5FmsVB/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: e84509fed911cccf2b4d3df80aaf0cf45e27ee011843b77b6465be5308e68da8
content_hash: 9fab454b877bf8b38581938e685657b42c360f10bdfd1a981414e26c3f522fd5
open_questions: 0
---
# Color Role Plan — Airbnb UI Kit

Figma file: Airbnb UI Kit (Community)
Node: 245:3518 (Colors)
Imported: 2026-11-19

## Imported Primitives

20 colors from Figma:
- Shades: shade-01 (#FFFFFF), shade-02 (#222222), shade-02-5 (#222222), shade-02-30 (#222222)
- Neutrals: neutral-01 (#F7F7F7), neutral-02 (#EBEBEB), neutral-03 (#DDDDDD), neutral-04 (#D3D3D3), neutral-05 (#C2C2C2), neutral-06 (#B0B0B0), neutral-07 (#717171), neutral-08 (#5E5E5E)
- Primary: primary-01 (#F6475F), primary-02 (#FF385C)
- Error: error-01 (#FEF8F6), error-02 (#C13515)
- Accents: accent-01 (#F6D7DF), accent-02 (#D03660)
- Semantic: discounts (#008A05), link (#004CC4)

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White = main background |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray for surface areas |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | White for elevated cards |
| border | neutral-03 | 245:3518 | #DDDDDD | Subtle border |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Stronger border |
| text | shade-02 | 245:3518 | #222222 | Dark text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb Rapi for primary buttons |
| primary-hover | primary-01 | 245:3518 | #F6475F | Slightly darker hover |
| primary-active | accent-02 | 245:3518 | #D03660 | Even darker active/pressed |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary |
| danger | error-02 | 245:3518 | #C13515 | Error red |
| success | discounts | 245:3518 | #008A05 | Green for success |
| warning | accent-01 | 245:3518 | #F6D7DF | Light pink for warning |
| info | link | 245:3518 | #004CC4 | Blue for info |
| input-error-bg | error-01 | 245:3518 | #FEF8F6 | Light pink background for error input state |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.25:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Q&A

Q: Use these color roles as shown in the recommended table? → A: Use these roles (Recommended) (chosen in chat)

## 학생 검토

- Student accepted the AI proposal for all 16 role mappings
- open_questions: 0
- Next: run `pnpm ds:apply-token-plan --prepare` to compute contrasts/hashes, then ask for approval
