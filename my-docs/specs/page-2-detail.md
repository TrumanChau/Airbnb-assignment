# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Listing Detail page only.
Every answer in parts 1, 2, 3 and 5 was read from the Figma frame "Detail" (1440 x 3601).
Part 4 describes the intended interactions.
The Figma frame contains personal host information, an Instagram name and a licence number. These are not included because this website may become public.
-->

## 1. What pages are you building?

- Listing Detail
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its photos, details, bedrooms and price.

## 2. Do you have a Figma link for each page?

- Listing Detail: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-?node-id=812-393

Use the complete Listing Detail frame as the visual reference.

## 3. What sections does each page have?

**Listing Detail**

1. **Header**
   - Airbnb logo picture on the left.
   - Search pill in the middle containing:
     - "Anywhere"
     - "Any week"
     - "Add guests"
     - Round search button.
   - Right side:
     - "Become a Host" link.
     - Globe icon button.
     - Menu button with profile picture.

2. **Title Row**
   - Property title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길".
   - Right side:
     - "공유하기" button with share icon.
     - "저장" button with heart icon.

3. **Property Photo Gallery**
   - Five property photos.
   - One large picture on the left.
   - Four smaller pictures arranged in two rows of two on the right.
   - Button "사진 모두 보기" on the last picture.
   - Follow the exact image arrangement and proportions shown in Figma.

4. **Property Summary**
   - Heading: "Entire home in Gangneung-si, South Korea".
   - Supporting text: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms".

5. **Guest Favourite**
   - Guest favourite box.
   - "Guest favourite" positioned between two leaf pictures.
   - Supporting text: "One of the most loved homes on Airbnb, according to guests".
   - Rating: "4.98".
   - Five-star rating icons.
   - Review count: "487 Reviews".

6. **Highlights**
   - Five rows.
   - Each row contains a small picture, a title and one line of supporting text.
   - Include the small text "Learn more about summaries" with an information icon.

7. **Translation Notice**
   - Grey notice box.
   - Text: "Some info has been automatically translated."
   - Link: "Show original".

8. **About This Place**
   - Heading: "About this place".
   - Show the first lines of the property description.
   - Include a "Show more" button.
   - Use only the description provided in the Things the Pages Show section.

9. **Where You'll Sleep**
   - Heading: "Where you'll sleep".
   - Two bedroom cards.
   - Each card contains a picture, bedroom name and bed information.

10. **Reservation Card**
    - Positioned on the right side, alongside the Property Summary, Guest Favourite, Highlights, Translation Notice, About This Place and Where You'll Sleep sections.
    - Original price: "$500", crossed out.
    - Discounted price: "$440".
    - Price unit: "night".
    - Rating: "4.99".
    - Review count: "337 reviews".
    - Booking information:
      - "CHECK-IN": "2/6/2023".
      - "CHECKOUT": "2/11/2023".
      - "GUESTS": "1 guest".
    - Main button: "Reserve".
    - Supporting text: "You won't be charged yet".
    - Display the four price breakdown lines listed in Things the Pages Show.
    - Total label: "Total before taxes".
    - Total amount: "$2,400".
    - Below the reservation card, display the link "리스팅 신고하기" with a flag icon.

11. **Inspiration**
    - Use the same Inspiration section as the Home page.
    - Follow the same layout, categories, typography, spacing and colours.

12. **Footer**
    - Use the same Footer as the Home page.
    - Follow the same layout, links, typography, spacing and colours.

**Things the pages show** (stays, menu items, products…)

**Highlights (title · text · picture):**

- Top 10% of homes · This home is highly ranked based on ratings, reviews and reliability. · picture none
- Near Anmok Beach · Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing. · picture none
- Roomy home with a full kitchen · A roomy private home with a full kitchen gives your group space to cook and settle in. · picture none
- Guests praise the cleanliness · Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home. · picture none
- Hosted by (host name) · Superhost · 6 years hosting · picture none

**About this place (the lines the Figma shows before "Show more"):**

- This is' stay 2572 ', located on the way to Anmok Coffee Street.
- We will try to provide a complete 'rest' for our guests.
- Stay 2572 provides a 40-pyeong space used by the host as a private house.
- (This is for 4 people)

**Bedrooms:**

- Bedroom 1 · 1 queen bed · picture none
- Bedroom 2 · 1 queen bed · picture none

**Price lines in the reservation card:**

- 500 x 5 nights · $2,500
- Long stay discount · -$300
- Cleaning fee · $200
- Service fee · $0

**Photos:**

- Five photos of the stay · picture none

## 4. What does each section do?

**Listing Detail**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" link, globe button, menu button: nothing, just shows them
- Title Row, "공유하기" button: nothing, just shows it
- Title Row, "저장" button: the heart turns full or empty when clicked. Not saved after the page reloads.
- Photos, a picture: nothing, just shows it
- Photos, "사진 모두 보기" button: nothing, just shows it
- Guest Favourite box: nothing, just shows it
- Highlights, a row: nothing, just shows it
- Highlights, "Learn more about summaries": nothing, just shows it
- Translation Notice, "Show original" link: nothing, just shows it
- About This Place, "Show more" button: nothing, just shows it
- Where You'll Sleep, a bedroom card: nothing, just shows it
- Reservation Card, "CHECK-IN", "CHECKOUT" and "GUESTS" boxes: nothing, just shows them
- Reservation Card, "Reserve" link: goes to /booking
- Reservation Card, price lines: nothing, just shows them
- Reservation Card, "리스팅 신고하기" link: nothing, just shows it
- Inspiration and Footer: the same as on the Home page

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin:
  - 80px for the Header, Title Row and Photos.
  - 160px for sections 4 to 10.
  - 48px in Inspiration and Footer.

- Space between sections:
  - 40px between the Header and Title Row.
  - 80px between the Photos and Property Summary.
  - In the left column, sections are split by a thin line with 32px or 48px above and below it.

- Space between cards (gap):
  - 9px between photos.
  - 16px between bedroom cards.
  - 24px between highlight rows.

- Widest content:
  - 1280px for the Photos.
  - 1120px for sections 4 to 10.
  - Left column: 653px.
  - Reservation card: 373px.

- Cards in one row:
  - 2 bedroom cards.
  - Photos: 1 big picture and 4 small pictures in 2 rows of 2.

- Other rules:
  - The Photos block is 567px tall.
  - The reservation card is 373px wide and 532px tall, with 12px corners and a soft shadow.
  - Corners: 12px on boxes and the "Show more" button.
  - Corners: 8px on bedroom pictures, the "Reserve" button and the grey notice box.
  - There are 250px of empty space between the last section and Inspiration.
  - This page is designed for a computer only (1440px).
  - Reproduce the actual Figma layout accurately.
  - Follow the exact section order and visual hierarchy.
  - Use the provided Airbnb UI Kit and its existing Storybook components wherever suitable.
  - Use linked component instances from the provided UI Kit rather than creating unrelated replacement components.
  - Reuse the UI Kit's existing colours, typography, icons, buttons, inputs and cards.
  - Use the supplied image assets where they can be identified as the correct Figma images.
  - Do not replace image placeholders with unrelated images.
  - Match the exact photo gallery arrangement, image proportions and dimensions.
  - Keep the reservation card on the right side of the main content.
  - Preserve all displayed text, prices, dates and ratings exactly as written.
  - Do not silently correct inconsistent prices, dates or ratings.
  - Do not add new sections, content or components.
  - Do not invent responsive breakpoints or mobile layouts. This page is designed for a 1440px desktop layout.
  - Treat Figma as the source of truth.
  - Do not redesign or reinterpret the layout.
  - If an image, interaction or content detail is unclear, ask before implementing it.
  - Use the existing signed Storybook components wherever applicable.
  - Ensure the final Listing Detail page visually matches the Figma frame.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
