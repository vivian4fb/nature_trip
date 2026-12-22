# Wildora design system

Wildora pairs a deep evergreen background with bright lime actions and the team's own
field photography. The leaf mark echoes the W in Wildora, with a
slender loris hanging in profile from the branch beneath it. Fine contour lines appear on
inner page headers and the home enquiry section.

Space Grotesk sets the large headings, wordmark and figures. Hanken Grotesk carries the
body, controls and italic scientific names. Both are served locally by Next.js.

The homepage starts with a choice of trips or the ten-day itinerary. Three figures lead
into the four expedition cards. Keep the season, duration and difficulty visible on each
card. The species index, guides, group photos, reviews, calendar and enquiry follow.

## Motion budget

Visitors change the home photograph with the previous and next buttons. The 500 ms
crossfade keeps the text still. The species page has its own motion settings. Its All
gallery drifts slowly and the focus-species carousel advances every five seconds.
Hover, focus or the pause button stops autoplay. Reduced motion disables autoplay,
gallery drift and the animated home progress indicator.

- **Curves** (tokens in `app/globals.css`): `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` for
  enter, exit and press; `--ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)` for movement on screen;
  `--ease-drawer` `cubic-bezier(0.32, 0.72, 0, 1)` for gesture follow-through. Never `ease-in`.
- **Budgets:** press 160 ms (`scale(0.97)`; gallery and species tiles `0.98`), hover colour 200 ms,
  photo hover zoom 300 ms at 2 %, nav underline 200 ms, accordions 250 ms (height + fade),
  messages after an action 200 ms (`.wd-appear`, `@starting-style`), mobile menu 200 ms in / 150 ms
  out (menu icon turns with it), header dropdowns 160 ms in / 120 ms out, filter-tab underline
  slides 260 ms (CSS transform), species-group switch fades the new group in 220 ms while the page
  jumps back to the tabs instantly, focus-species details cross-fade 300 ms and photos 450 ms,
  lightbox captions fade in 200 ms. Springs have no bounce: species re-flow 0.35.
- **Lightbox:** a swipe follows through on the drawer curve (300 ms); arrow keys and buttons change
  photo instantly, because keyboard actions repeat too often to animate.
- **Longer by design:** the itinerary photo cross-fade (600 ms) and the route map drawing itself
  once in view are storytelling, not controls.
- Hover effects run only for a real pointer (`@media (hover: hover) and (pointer: fine)`; Tailwind's
  `hover:` already checks `hover: hover`).
- **Reduced motion is gentler, not zero:** fades stay, movement goes (no slide, zoom or height
  animation). `prefers-reduced-transparency` and `prefers-contrast` are honoured too.

## Layout

- On wide screens, keep the animal to the right and the text to the left. On phones,
  use the space above the headline for the animal's face. Check every crop in both views.
- Keep the navigation transparent over the first photo and opaque after scrolling.
  The floating WhatsApp shortcut steps aside for the home carousel and other WhatsApp links.
- Use underlined tabs for filters and the sticky secondary navigation for long pages.
  Reserve gold for field notes and coral for errors or challenging grades.
- Print itineraries use dark text on white paper.

## Files

| File | Role |
|---|---|
| `app/globals.css` | Tokens and every shared class. Some names are historical (`glass`, `card-3d`, `chip`, `link-arrow`) |
| `components/HomeHero.tsx`, `components/WildlifeCarousel.tsx` | Home headline and actions, responsive photo sources and species controls |
| `app/[locale]/home.css` | Subject positions, gradient overlays, statistics and expedition cards |
| `app/contours.svg` | Decorative contour lines for inner pages and the home enquiry section |
| `components/SpeciesIndex.tsx` | Home species index: underline tabs, Motion layout spring, lightbox with species notes |
| `components/FilterTabs.tsx` | Underline filter tabs; one bar slides between tabs (CSS transform, works inside the sticky bar) |
| `components/FloatingGallery.tsx` | Species gallery in packed columns; drifts on "All", still masonry otherwise (adapted from Originkit) |
| `components/BlurCarousel.tsx` | Focus-species photo carousel: edge blur on hover, press tilt, swipe (adapted from Originkit); autoplay is the active dot's fill in `SpeciesExplorer` |
| `components/PageNav.tsx` | Sticky in-page nav under the main bar (Practical info, Trips) |
| `components/SpeciesCaption.tsx` | Lightbox notes panel: Latin name, description, size, IUCN status, range |
| `lib/speciesFacts.json` | Notes for every field photo; sources and doubts in `SPECIES_FACTS_REVIEW.md` |
| `components/GuestReviews.tsx` | "What our guests say": first review featured large, the rest beside it; hidden on the live site if `reviews` in `lib/data.ts` is empty |
| `components/SeasonLegend.tsx` | Key for the month charts (green runs, grey no departures) |
| `components/PhotoStrip.tsx` | "What you might see" strip on trip pages (Embla) |
| `lib/placePhotos.ts`, `lib/routePhotos.ts` | Credited Wikimedia landscape photos and which days of each trip's itinerary show them ("Photographed at …" when it is an example from elsewhere) |
| `components/FloatingCTA.tsx` | The one floating button: WhatsApp |
| `public/photos/field/`, home "Long before Wildora", Custom groups | The team's own photos from past field courses: a large lead photo beside four smaller ones, captions with month and year; built from camera originals by `scripts/build-images.mjs` at quality 86 |
| `components/HeroImage.tsx` | Every eagerly loaded hero `<img>` goes through this client component: in a server component React turns it into a preload hint that every page linking to it would download |
| `app/[locale]/practical/page.tsx` | Practical info as a trail of four stages in the order a guest acts (`.trail`): stage heads stick beside a rail on wide screens; pace scale, booking conditions, tickable packing list (`.pack-item`), one-at-a-time inclusions (`details name`) |
| `app/[locale]/schools/page.tsx` | Custom groups: group entries led by the team's field-course photos (thumbnail beside the text on phones), the sample day as six slots hung off a thin rail of daylight, dawn to after dark (`.day-band`, the page's one bold element: down the left on phones, across the top on wide screens), customise options as ruled rows whose items flow as one line (`.opt-list`), one closing block with the health condition |
| `app/[locale]/trips/RouteStory.tsx` | Each trip's itinerary: on wide screens a sticky place photo cross-fades as the days scroll past (photos per day in `lib/routePhotos.ts`); below 1024 px the days are a plain list with no photos, each joined to the next by a centred green arrow whose tail fades in from above (an inline SVG with its own size and stroke) |
| `app/[locale]/species/SpeciesExplorer.tsx` | Species page tabs + gallery; lightbox is yet-another-react-lightbox |
| `app/[locale]/species/page.tsx` | Also the collapsed species list under the gallery (`.species-index`, a `.wd-acc` accordion): every photo's notes as plain text for search engines |
| `app/[locale]/trips/[id]/page.tsx` | Trip page; each departure row ends with a quiet "Ask about this date" link (opens the form pre-filled), the panel beside keeps the one green WhatsApp button |
| `components/Navigation.tsx` | Evergreen bar, clear with white text over the home hero until scrolled. Trips ▾ · Species · About ▾ · Travel info ▾ from 1024 px (dropdowns: page names only, left-aligned), full-screen menu below |
| `app/icon.svg`, `app/favicon.ico` | Browser tab icon: the leaf and loris mark (`components/LeafMark.tsx`); the .ico is the same mark at 16, 32 and 48 px for browsers without SVG icons |
| `components/Footer.tsx` | Link columns, WhatsApp as a quiet link (one green button per screen), bottom row with every legal page; text uses `--wd-muted` on the darker footer for contrast |
| `components/LegalPage.tsx` | Legal document layout: draft notice, contents list, section cards, last updated, see also |
| `components/LanguageSwitcher.tsx` | Footer and menu language list; renders only once a second language is published |
| `components/map/shared.tsx` | Map styles. Maps size themselves to the screen height; route maps put the stop list beside the map on wide screens |
| `scripts/build-images.mjs` | `npm run build:images`: hero crops from the originals + `lib/placeholders.json` |
| `lib/placeholders.ts` | Thumbhash blur behind each photo until it loads (`blurStyle`, `blurUrl`) |

## Tokens

| Token | Value | Use |
|---|---|---|
| `--wd-night` | `#071712` | Page background |
| `--wd-deep` | `#0c211b` | Alternate sections and image placeholders |
| `--wd-canopy` | `#203932` | Months without departures |
| `--wd-ink`, `--wd-muted`, `--wd-faint` | `#f5f9f6`, `#c0cec8`, `#a1b5ac` | Primary, secondary and tertiary text |
| `--wd-emerald` | `#89d890` | Months with departures |
| `--wd-lime` | `#c1fa67` | Primary actions, highlighted words and active controls |
| `--wd-sun` | `#f3c572` | Endemic species and moderate grade |
| `--wd-trogon` | `#ffab97` | Errors and challenging grade |

Maps keep their own palette under `.wdm`.

## Rules

- Caption photos with species, Latin name and where on the route. Tag "Endemic" only for
  species found nowhere outside the Western Ghats.
- Reviews only from real guests, with permission, word for word.
- One primary action per block. Keep the homepage carousel under visitor control.
- New photos: add the file under `public/photos/`, register it in `lib/photos.ts`, add its notes
  to `lib/speciesFacts.json`, then run `npm run build:images` to refresh the placeholders.
