# Broad Reach design system

For brdrch.com and any other Broad Reach interface. The Figma Components page is the source of truth. If this file and Figma disagree, follow Figma.

Rule for builds: reuse the tokens and components here. No one-off colors, fonts, spacing or button styles.

## 1. Colors

| Name | Value | Use |
|---|---|---|
| Primary teal | #005D69 | Heroes, call-to-action band, links, stat values |
| Deep teal | #00434C | Small bars and cards, never full sections |
| Mid teal | #248791 | Map and illustration fills |
| Overline teal | #599DA3 | Overlines on light backgrounds |
| Sky teal | #A8D8DD | Overlines and labels on dark or photos |
| Light teal | #D9E6E8 | Transit pill, tinted backgrounds |
| Pale teal | #EEF4F5 | Light section background |
| Brand yellow | #FFED50 | Primary buttons, arrow circles, announcement banner |
| Ink | #111827 | Headings, button text |
| Body gray | #374151 | Body text |
| Muted gray | #6B7280 | Captions, metric labels |
| Border gray | #E5E7EB | Card, field and chip borders |
| Surface gray | #F9FAFB | Footer, form fields |
| White | #FFFFFF | Page background |

Component-only values: case card fill #00505A, metric divider #CCD6DB.
Card rows that change color go light to dark, left to right: #A8D8DD, #94C9CF, #81BBC0, #6DACB2, #599DA3.

## 2. Type (Inter)

| Style | Size / line height | Weight | Letter spacing |
|---|---|---|---|
| Heading 1 | 48 / 56 | Semi Bold | -0.96 |
| Heading 2 | 40 / 48 | Semi Bold | -0.8 |
| Heading 3 | 32 / 40 | Semi Bold | -0.64 |
| Heading 4 | 24 / 32 | Semi Bold | -0.48 |
| Heading 5 | 20 / 28 | Semi Bold | 0 |
| Body large | 18 / 28 | Medium | 0 |
| Body | 16 / 24 | Regular | 0 |
| Body small | 14 / 20 | Regular | 0 |
| Overline | 14 / 20, uppercase | Semi Bold | 1.4 |
| Button | 16 / 24 | Semi Bold | 0 |

Hero heading: 40 on tablet, 32 on mobile. Section headings: 30 on tablet, 28 on mobile.

## 3. Spacing and corners

- Spacing (px): 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96.
- Corners (px): 12 fields and chips, 16 photo cards, questions and banners, 20 text and article cards, 24 solution cards, pill for buttons.

## 4. Screen sizes

| | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| Side padding | 96 (content 1248) | 40 | 24 |
| Section padding | 96 | up to 72 | 56 |
| Navigation | Full, with dropdowns | Menu button | Menu button |
| Footer | Desktop | Mobile version | Mobile version |
| Card grids | 3 to 5 across | 2 across | Stacked, or a scrolling row with arrows |
| Metrics | In a row | In a row | Stacked |
| Steps | 4 in a row | One column | One column |

## 5. Components

| Component | Spec |
|---|---|
| Buttons | 48 tall, 24 side padding, pill. Primary: yellow, ink text. Outline: ink at 20%, for light backgrounds. Ghost: white, for teal or photos |
| Arrow circle | 26 yellow circle, 32 with large links, ink arrow |
| Navigation | 40 top bar and 78 main bar, 48 side padding, 28 between links. Teal on Home, white elsewhere. Current page in Semi Bold |
| Announcement banner | 44 tall, yellow, 14 / 20 text, close button |
| Call-to-action band | Primary teal at 78% over a photo. Padding 64 / 96 desktop, 64 / 40 tablet, 64 / 24 mobile. Same on every page |
| Footer | Surface gray, 64 / 96 padding. The Asendia mention is mandatory |
| Transit pill | Light teal, teal Semi Bold 14, padding 7 / 14 / 7 / 12, 16 clock icon |
| Carousel arrows | 44 circles, 12 apart. Yellow when active, faded outline at the first or last card |
| Form field | 48 tall, surface gray, border gray, corner 12, Semi Bold 14 label |
| Tracking search | 51 tall white pill with a primary button |
| Question search | 64 tall white pill, shadow 0 12 32 rgba(0,38,46,.25) |
| Question and answer | White, border gray, corner 16. Open: 1.5 border in overline teal |
| Back to top | 52 tall deep teal pill, 48 circle on mobile, shadow 0 10 24 rgba(0,38,46,.3) |
| Solution card | 240 x 460, corner 24, Light 26 title, 56 line icon |
| Case card | #00505A, corner 16, photo on top, Semi Bold 24 title, sky teal text |
| Article card | 384 wide, corner 20, cover 216 with the contour pattern in one of six colors |
| Metric | Bold 34 value with icon beside it, Medium 13 label, #CCD6DB dividers |
| Partner chip | 152 x 52, white, border gray, corner 12, logo in gray |

## 6. Hover

- Arrow in a circle moves 3 px right. Arrow in a button or title link moves 4 px right.
- Solution card icons move: the pin lifts and tilts, the truck tilts, up and down arrows shift 6 px, the globe turns 35 degrees.

## 7. Rules

- One yellow button per section.
- Full-width sections use primary teal, never the deep teals.
- Separate cards with borders and backgrounds, not shadows. Exceptions: question search, back to top and the floating tracking card in service heroes.
- Illustrations: one object, one soft backing shape, one yellow accent, square corners and flat line ends. Use the light or dark version to match the background. Full rules: ILLUSTRATIONS.md.
- Icons are flat, in teal, light teal and yellow.
- Crop the contour pattern to fit. Never enlarge it.
- Touch targets are at least 44 px.
