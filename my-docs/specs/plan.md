# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/Fr0LVjXOTyK66ZJbV5qsm0/Untitled
- Mood words: clean, warm, inviting

### Token intent

- Main action: Airbnb coral/pink (#FF385C) for primary buttons
- Text: Dark (#222222) for primary, grey (#717171) for secondary
- Notes from the documents: Colors come from Figma file via kit tokens

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search button, Reserve button, Explore stays | FR-001, FR-002, FR-003 |
| Card | Property cards, Reservation cards | FR-001, FR-003, FR-004 |
| Chip | Filter chips (if needed) | — |
| Dropdown | Search fields (Where, Check-in, etc.) | FR-002 |
| Navigation | Header and main navigation | FR-001 |
| Tabs | Search panel tabs | FR-002 |
| TextInput | Search input fields | FR-002 |
| Accordion | Property details (if needed) | — |
| Tooltip | Help tooltips | — |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb | Introduce Airbnb, search stays, view popular stays and reservations | FR-001, FR-002, FR-004 |
| ListingDetail | /listing | Kalani's guesthouse TAHAA · Airbnb | Display property details, photos, booking | FR-003 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | "airbnb", "Start your next stay", "Become a Host", "Help", "English (US)" |
| Main Navigation | Navigation | "HOME", "STAYS", "DESTINATIONS", "YOUR RESERVATIONS", "TRAVEL INSPIRATION", "AIRBNB" |
| Hero | — | "START YOUR TRIP", "Find a place to stay with Airbnb", "EXPLORE STAYS" |
| Search Panel | Tabs, TextInput, Button | "FIND A STAY", "YOUR RESERVATIONS", "SAVED HOMES", "WHERE", "CHECK-IN", "CHECK-OUT", "WHO", "Search" |
| Popular Stays | Card | "Stay in Seoul", "VIEW ALL STAYS", "Groveland, California", "Yosemite National Park", "View property details" |
| Your Reservations | Card | "Your reservations", "VIEW ALL RESERVATIONS", "ty house, stay farm", "VIEW DETAILS" |
| Travel Inspiration | Chip | "Inspiration for future getaways", "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips" |
| Footer | — | Destinations, Support, Hosting links, "© 2026 Airbnb, Inc." |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | "airbnb", "Become a Host", "Help" |
| Property Information | — | "Kalani's guesthouse TAHAA", "Gangneung-si, South Korea", "4.98", "487 reviews", "Save", "Share" |
| Photo Gallery | — | "Show all photos" |
| Property Overview | — | "Entire home in Gangneung-si, South Korea", "4 guests", "2 bedrooms", "2 beds", "2 bathrooms" |
| Guest Favourite | — | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "487 reviews" |
| Booking Panel | Button, TextInput | "$500", "$440", "/ night", "CHECK-IN", "CHECK-OUT", "GUESTS", "Reserve", "You won't be charged yet" |
| Highlights | — | "Highlights", "Top 1% of homes", "Near Anmok Beach", "Privacy from neighbors", "Guests praise the cleanliness", "Hosted by B2" |
| About This Place | — | "About this place", "Show more" |
| Sleeping Arrangements | Card | "Where you'll sleep", "Bedroom 1", "Bedroom 2" |
| Footer | — | "Inspiration for future getaways", categories, "Support", "Hosting", "Airbnb" |

### Data and actions

- Search panel: Demo only, no real search
- Reserve button: Demo only, shows confirmation message
- Save/Share buttons: Demo only
- Heart icon on cards: Toggles saved state (demo only)
