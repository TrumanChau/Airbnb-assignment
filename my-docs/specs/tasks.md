# Tasks

## Before you start

- [ ] Review Figma design at https://www.figma.com/design/Fr0LVjXOTyK66ZJbV5qsm0/Untitled?node-id=0-1
- [ ] Confirm all images are in my-assets/images/
- [ ] Confirm design tokens are imported via pnpm ds:figma

## Design system

- [ ] Import colors and typography from Figma
- [ ] Verify all Storybook components are available (Button, Card, Chip, Tabs, TextInput, Navigation)
- [ ] Create any missing components

## Website

- [ ] Create Home page (/) with all 8 sections
- [ ] Create ListingDetail page (/listing) with all sections
- [ ] Add property images to public/images/
- [ ] Add hero background image
- [ ] Verify page layout matches Figma at 1440px
- [ ] Test all demo interactions (search, buttons, links)
- [ ] Run pnpm web:build to verify build succeeds
- [ ] Run pnpm typecheck to verify no TypeScript errors

## Deploy

- [ ] Run pnpm ds:deploy to publish the site
