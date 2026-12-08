---
kind: page
site: Airbnb
revision: 6
status: approved
source_ref: my-docs/specs/plan.md
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Button": { "codeHash": "12092ccece24e8811e9aa53f3b3ef5aadd37fabd578f8f3f7ab99ccdf685c2a6", "cssHash": "112093f8656b525c633791f85fefd67bd8d020dbe67ce19f611d3142c60d39e5", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "504aa6c2a231a987f9a6a263c8e14af0bdb856d7652a9606aa6374271c609b41" },
    "Card": { "codeHash": "9116e3307a75748bdcfedc0c873325efc5173fa3dcc61ab6cd925e607b64dd3b", "cssHash": "90ff3b2d2f2cb7e837e208a7a1e54e71dd9ca8f8ef22a9b2cb1e679866e810d9", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "504aa6c2a231a987f9a6a263c8e14af0bdb856d7652a9606aa6374271c609b41" },
    "Navigation": { "codeHash": "627bb8bcb958027ba0f5ea54c92b78765ff06720dcee8f44212946a7179aee6f", "cssHash": "2c78fa85c0f4325a22b514607bd5d0a93b9d6038f6352768957da2ae6c8a6708", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "504aa6c2a231a987f9a6a263c8e14af0bdb856d7652a9606aa6374271c609b41" }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "my-docs/inbox/page-1-home.md; Figma screen",
      "responsive": "Desktop 1440px",
      "sections": [
        { "id": "header", "items": [{ "id": "nav", "component": "Navigation", "props": { "type": "main" }, "states": ["default"] }] },
        { "id": "hero", "items": [{ "id": "hero-btn", "component": "Button", "props": { "variant": "primary", "size": "l" }, "children": ["EXPLORE STAYS"], "states": ["default"] }] }
      ]
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "evidence": "my-docs/inbox/page-2-detail.md; Figma screen",
      "responsive": "Desktop 1440px",
      "sections": [
        { "id": "header", "items": [{ "id": "nav", "component": "Navigation", "props": { "type": "main" }, "states": ["default"] }] },
        { "id": "booking", "items": [{ "id": "reserve-btn", "component": "Button", "props": { "variant": "primary" }, "children": ["Reserve"], "states": ["default"] }] }
      ]
    }
  ]
}
```

## Summary

- **Home page** (/) - Header with Navigation, Hero with Button
- **ListingDetail page** (/listing) - Header with Navigation, Booking panel with Reserve button
- Uses Button, Card, Navigation components from catalog
- Copy from user documents preserved exactly

## Summary

- **Home page** (/) with one section: Hero with Button
- Uses Button component from catalog
- Copy: "EXPLORE STAYS"
