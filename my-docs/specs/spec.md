# Spec

## User stories

### P1 — Must have

**FR-001: Browse Home page**
- Given: A visitor opens the Home page
- When: They view the page
- Then: They see the header with two navigation rows, hero section with photographic background, search panel overlapping the hero, popular stays section with 4 cards, reservations section with 3 cards, travel inspiration section, and footer with 3 columns

**FR-002: Search for accommodation**
- Given: A visitor is on the Home page
- When: They enter destination, dates, and guests in the search panel
- Then: They can click the circular pink Search button to find stays (demo only)

**FR-003: View property details**
- Given: A visitor clicks a property card
- When: They view the property
- Then: They see property image, name, location, rating, and heart/save icon

**FR-004: View reservations**
- Given: A visitor is on the Home page
- When: They view the Your Reservations section
- Then: They see 3 reservation cards with property thumbnail, name, dates, and Upcoming status indicator

**FR-005: Browse travel inspiration**
- Given: A visitor scrolls to the Travel Inspiration section
- When: They view the categories
- Then: They see 7 category chips: Popular, Arts & Culture, Beaches, Mountains, Outdoors, Unique Stays, Travel Tips

## Functional requirements

- Header has two rows: main header (logo, navigation, account controls) and secondary navigation (Home, Stays, Experiences, Online Experiences, Travel Inspiration, Help)
- Hero section has photographic background with rounded corners, heading on left side
- Search panel is white card with rounded corners, overlaps bottom of hero section
- Search panel has 3 tabs: Find a stay, Your reservations, Saved homes
- Search panel has 4 fields: Where, Check-in, Check-out, Who with circular pink search button
- Popular Stays section has 4 cards in one horizontal row
- Each stay card has: property image, heart icon at top-right, property name, location, rating
- Stay cards: Gangnam Modern Stay (Gangnam-gu, Seoul, 4.9), Itaewon Cozy House (Yongsan-gu, Seoul, 4.8), Namsan View Apartment (Yongsan-gu, Seoul, 4.9), Hongdae Studio (Mapo-gu, Seoul, 4.7)
- Your Reservations section has 3 cards in one horizontal row
- Each reservation card has: property thumbnail on left, reservation info on right, Upcoming status indicator
- Reservation cards: Cozy House Seoul (Dec 15-20, 2024), Ocean View Villa (Dec 18-22, 2024), City Center Apartment (Dec 20-25, 2024)
- Travel Inspiration has horizontal category chips on light background
- Footer has 3 columns: Destinations, Support, Hosting
- Footer bottom row has copyright and legal links
- All buttons and links are demo-only (no real booking or navigation)
- Heart icon on property cards toggles saved state (demo only)

## Edge cases

- Search with no results: show "No stays found" message
- Invalid dates: show error message
- Missing images: show placeholder
- Property image not available: use placeholder from Figma

## Success criteria

- **SC-001**: Home page loads and displays all 7 sections (Header with two rows, Hero, Search Panel, Popular Stays, Reservations, Travel Inspiration, Footer)
- **SC-002**: All 4 popular stay cards display with images, names (Gangnam Modern Stay, Itaewon Cozy House, Namsan View Apartment, Hongdae Studio), locations, and ratings
- **SC-003**: All 3 reservation cards display with thumbnails, property names (Cozy House Seoul, Ocean View Villa, City Center Apartment), dates, and Upcoming status
- **SC-004**: Search panel displays with 3 tabs and 4 fields in correct layout
- **SC-005**: Page visually matches Figma design at 1440px viewport with correct spacing, typography, and colors
- **SC-006**: Header shows two-row layout with logo, navigation items, and account controls

## Clarifications

- Q: What happens when clicking "Explore stays"? → A: Demo only, scrolls to search panel
- Q: What happens when clicking "Reserve"? → A: Demo only, no real booking
- Q: Do footer links navigate? → A: Display-only for now
- Q: Do search fields open pickers? → A: Display-only for now
- Q: Does heart icon toggle? → A: Demo only, visual toggle only

## Key entities

- **Property**: name (Gangnam Modern Stay, Itaewon Cozy House, Namsan View Apartment, Hongdae Studio), location (Gangnam-gu/Yongsan-gu/Mapo-gu, Seoul), rating (4.7-4.9), image
- **Reservation**: property name (Cozy House Seoul, Ocean View Villa, City Center Apartment), check-in date, check-out date, status (Upcoming), thumbnail
- **User**: saved homes, reservations
