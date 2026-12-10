# 21 Days of Prayer — Build Report (v2: Vertical 2:3.5 Card Layout)

**Project Root:** `/Users/mikeydubsj/Documents/21 DOP`  
**Build Type:** Static single-page web application (vanilla HTML, CSS, JavaScript — zero build tools or external JS dependencies)  
**Revision Summary:** Includes all initial build features plus the `2:3.5` vertical business-card aspect ratio and hero-scaled responsive card updates in `styles.css`.

---

## 1. Page Structure Summary

The site runs from a single HTML document (`index.html`) styled by `styles.css` and driven by `app.js`, structured in four layers:

1. **Full-Page Background Layer (`.bg-layer`)**
   - Fixed full-viewport backdrop that preloads `background.jpg` from `CONFIG.ASSET_BASE_URL` off-DOM.
   - Displays a dark atmospheric gradient fallback (`#242b3a` → `#131720` → `#0d1017`) until `background.jpg` is provided, layered under a vignette scrim (`.bg-scrim`) to preserve foreground text readability.
2. **Site Header (`.site-header`)**
   - Frosted translucent header (`max-width: 1260px`) containing the `January 4 – 24` / `21 Days of Prayer` lockup, a contextual **Back to Today** (or **Campaign Notice**) button, a **Jump to a day…** dropdown for all 21 days (dual-card days marked with `★`), and a 2px bottom progress bar.
3. **Main Centered Stage (`.main-stage`)**
   - **Holding View (`#holding-view`):** Automatically displayed on load whenever today's date falls outside January 4–24, presenting a neutral pre-campaign or post-campaign notice with a **Preview Day 1** / **Browse the 21 Days** button.
   - **Active Day View (`#day-view`):** Displays the active calendar date and day count (`Day X of 21`), an optional special-focus badge on dual-card days, the centered card container (`#cards-container`), and **Previous / Next** navigation buttons with a `X / 21` indicator.
4. **Vertical `2:3.5` Hero Card Responsive Architecture (`styles.css`)**
   - **Exact Business-Card Ratio:** `.card-media` enforces `aspect-ratio: 2 / 3.5` (height = 1.75× width) at every screen size, with `object-fit: contain` on loaded images so designer artwork is never cropped.
   - **Single-Card Days (Desktop `> 820px`):** Centered horizontal split (`max-width: 1040px`) featuring a prominent vertical card column (`clamp(310px, 40vh, 400px)` — `320 × 560 px` at `1280×800`, up to `400 × 700 px` on large desktops) paired with scaled editorial copy (`card-title` up to `2.7rem`, `card-prompt` up to `1.18rem`).
   - **Dual-Card Days (Desktop `> 1040px`):** Spacious 2-column grid (`max-width: 1220px`, `gap: 1.75rem`) where each card is its own side-by-side split (`clamp(235px, 31vh, 290px)` card visual — `248 × 434 px` each at `1280×800`), keeping both cards and their prayer copy readable above the fold without feeling cramped.
   - **Medium Screens (`821px – 1040px`):** Dual cards remain side by side in 2 columns, with each card switching internally to a centered framed `2:3.5` visual (`width: min(calc(100% - 2.5rem), 290px)`) above its copy.
   - **Mobile & Small Tablets (`≤ 820px`):** Single- and dual-card days stack vertically (`max-width: 520px`) with each `2:3.5` card prominently framed at `clamp(235px, 68vw, 300px)` (`265 × 464 px` on a `390×844` viewport), rounded corners, and elevation shadow — full and readable without excessive scrolling and zero horizontal overflow.

### Date Resolution Logic (`app.js`)
- Reads the visitor's local browser date (`new Date()`), with optional QA query overrides `?date=YYYY-MM-DD` and `?day=1..21`.
- Default year-agnostic mode (`CONFIG.CAMPAIGN_YEAR = null`):
  - **Jan 1–3** → pre-campaign holding screen (*"21 Days of Prayer Begins Soon"*).
  - **Jan 4–24** → active campaign (`dayIndex = dayOfMonth - 4`), displaying that day's card(s).
  - **Jan 25–Dec 31** → post-campaign holding screen (*"21 Days of Prayer Has Concluded"*).
- Setting `CONFIG.CAMPAIGN_YEAR` to a numeric year (e.g., `2027`) switches to exact full-date comparison against `YYYY-01-04` and `YYYY-01-24`.

---

## 2. Full List of Components & Features Built

### Interactive Components & Capabilities
- **Date-Aware Campaign Router:** Auto-selects today's card on load (Jan 4–24) or falls back to the neutral pre/post holding screen.
- **Off-DOM Image Preloader & Solid Placeholders:** Preloads every `card-XX.jpg` and `background.jpg` via `new Image()` before attaching `<img>` to the DOM; missing or failing images seamlessly display a solid muted `2:3.5` placeholder showing card number, day number, date, and theme title with zero broken-image icons.
- **Single-Card Hero Renderer:** Renders the 16 single-card days in a prominent horizontal split layout on desktop and framed vertical layout on mobile.
- **Dual-Card Renderer with Special Campaign Distinction:** Renders the 5 dual-card days (Jan 4, Jan 7, Jan 11, Jan 16, Jan 20) side by side on desktop and stacked on mobile, giving special campaign cards a distinct sage-teal top accent bar, border tint, campaign pill (`Special Focus · <Campaign Name>`), and 3-point prayer list.
- **Manual Day Navigation:** **Previous / Next** buttons with adjacent date/day labels and boundary disabling, **Jump to a day…** dropdown selector, contextual **Back to Today** / **Campaign Notice** button, campaign progress bar, and keyboard `←` / `→` arrow shortcuts.
- **Accessibility & Motion Preferences:** Semantic landmarks, `aria-live="polite"` updates, accessible `role="img"` placeholder labels, non-duplicated heading hierarchy, visible focus indicators, and `prefers-reduced-motion` support.

### All 26 Cards Mapped Across 21 Days

| Card # | Image File | Date | Day | Type | Theme / Title | Day Layout |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| 01 | `card-01.jpg` | Jan 4 | Day 1 | Campaign Logo | DOP Logo (21 Days of Prayer) | **Dual-Card** |
| 02 | `card-02.jpg` | Jan 4 | Day 1 | Daily Prayer | Belt of Truth (`Ephesians 6:10-20`) | **Dual-Card** |
| 03 | `card-03.jpg` | Jan 5 | Day 2 | Daily Prayer | Breastplate of Righteousness (`Ephesians 6:10-20`) | Single-Card |
| 04 | `card-04.jpg` | Jan 6 | Day 3 | Daily Prayer | Shoes of Readiness (`Ephesians 6:10-20`) | Single-Card |
| 05 | `card-05.jpg` | Jan 7 | Day 4 | Daily Prayer | Shield of Faith (`Ephesians 6:10-20`) | **Dual-Card** |
| 06 | `card-06.jpg` | Jan 7 | Day 4 | Special Campaign | Hope Can't Wait | **Dual-Card** |
| 07 | `card-07.jpg` | Jan 8 | Day 5 | Daily Prayer | Helmet of Salvation (`Ephesians 6:10-20`) | Single-Card |
| 08 | `card-08.jpg` | Jan 9 | Day 6 | Daily Prayer | Sword of the Spirit (`Ephesians 6:10-20`) | Single-Card |
| 09 | `card-09.jpg` | Jan 10 | Day 7 | Daily Prayer | Proclaim the Kingdom (`Colossians 3:12-17`) | Single-Card |
| 10 | `card-10.jpg` | Jan 11 | Day 8 | Daily Prayer | Love (`Galatians 5:22-24`) | **Dual-Card** |
| 11 | `card-11.jpg` | Jan 11 | Day 8 | Special Campaign | Revival at Concord | **Dual-Card** |
| 12 | `card-12.jpg` | Jan 12 | Day 9 | Daily Prayer | Joy (`John 15:9-11`) | Single-Card |
| 13 | `card-13.jpg` | Jan 13 | Day 10 | Daily Prayer | Peace (`Isaiah 26:3`) | Single-Card |
| 14 | `card-14.jpg` | Jan 14 | Day 11 | Daily Prayer | Patience (`1 Corinthians 15:58`) | Single-Card |
| 15 | `card-15.jpg` | Jan 15 | Day 12 | Daily Prayer | Kindness (`Titus 3:3-7`) | Single-Card |
| 16 | `card-16.jpg` | Jan 16 | Day 13 | Special Campaign | Scotland Church Plant (paired with `card-17.jpg`) | **Dual-Card** |
| 17 | `card-17.jpg` | Jan 16 | Day 13 | Daily Prayer | Goodness (`Matthew 5:16`, paired with `card-16.jpg`) | **Dual-Card** |
| 18 | `card-18.jpg` | Jan 17 | Day 14 | Daily Prayer | Proclaim the Kingdom (`Acts 2:42`) | Single-Card |
| 19 | `card-19.jpg` | Jan 18 | Day 15 | Daily Prayer | Faithfulness (`Galatians 6:9-10`) | Single-Card |
| 20 | `card-20.jpg` | Jan 19 | Day 16 | Daily Prayer | Gentleness (`1 Peter 3:14-17`) | Single-Card |
| 21 | `card-21.jpg` | Jan 20 | Day 17 | Special Campaign | Easter at Concord (paired with `card-22.jpg`) | **Dual-Card** |
| 22 | `card-22.jpg` | Jan 20 | Day 17 | Daily Prayer | Self-Control (`Proverbs 25:28`, paired with `card-21.jpg`) | **Dual-Card** |
| 23 | `card-23.jpg` | Jan 21 | Day 18 | Daily Prayer | Reach Others (`1 John 3:18`) | Single-Card |
| 24 | `card-24.jpg` | Jan 22 | Day 19 | Daily Prayer | Grow in Community (`Hebrews 10:23-25`) | Single-Card |
| 25 | `card-25.jpg` | Jan 23 | Day 20 | Daily Prayer | Serve Christ (`Colossians 3:23-24`) | Single-Card |
| 26 | `card-26.jpg` | Jan 24 | Day 21 | Daily Prayer | Proclaim the Kingdom (`Romans 10:13-15`) | Single-Card |

---

## 3. File Dependencies

### Core Application Files
- `index.html` — Single-page HTML shell and font links
- `styles.css` — Full responsive stylesheet (`2:3.5` card sizing, hero single/dual grids, dark scrim, placeholders)
- `app.js` — Configuration, 21-day/26-card dataset, date logic, image preloader, and navigation controls
- `assets/README.md` — Drop-in reference for designers/maintainers (not loaded by the browser)

### External Dependencies (Optional, with Fallbacks)
- Google Fonts stylesheet (`Cormorant Garamond`, `Plus Jakarta Sans`) via `fonts.googleapis.com`; falls back cleanly to system serif (`Georgia`) and system sans-serif if unavailable.

### Expected Image Assets (Resolved via `CONFIG.ASSET_BASE_URL`, Default `./assets`)
- `background.jpg` (1 full-page background image)
- `card-01.jpg` through `card-26.jpg` (26 vertical `2:3.5` prayer cards)

---

## 4. Assumptions Made During the Build

1. **Vertical Business-Card Proportions (`2:3.5`):** Designer artwork will be supplied in vertical `2:3.5` dimensions; `object-fit: contain` ensures zero cropping if minor dimension variations occur.
2. **Default Local Assets Folder:** `CONFIG.ASSET_BASE_URL` defaults to `./assets` for instant local drop-in and can be swapped to a CDN URL in one line.
3. **Jan 4 Logo Card Copy:** Added a brief kickoff subtitle and welcome sentence alongside `card-01.jpg` (DOP Logo) so it balances visually with Day 1 (`card-02.jpg`).
4. **Special Campaign Formatting:** Formatted the three prayer sentences on each special campaign card into a 3-item bulleted list while preserving the exact copy and capitalization verbatim.
5. **Browsing from the Holding Screen:** Allowed manual browsing of all 21 days from the holding screen and header dropdown while still defaulting to the holding screen on load outside Jan 4–24.
6. **Year-Agnostic Calendar Window:** Left `CONFIG.CAMPAIGN_YEAR` as `null` so the page works automatically every January without yearly code edits.
7. **Browser Local Timezone:** Date detection uses the visitor's local clock (`new Date()`) to keep the site 100% static.

---

## 5. Known Limitations & Items to Update Later

1. **Supply Designer Images / CDN Path:** Add `background.jpg` and `card-01.jpg`–`card-26.jpg` to `assets/` or update `CONFIG.ASSET_BASE_URL` in `app.js` (line 12).
2. **Pre-Launch December Messaging (`CONFIG.CAMPAIGN_YEAR`):** If sharing the URL in December before a January campaign, set `CONFIG.CAMPAIGN_YEAR` in `app.js` (e.g., `2027`) so visitors see *"Begins Soon"* instead of *"Has Concluded"*.
3. **Background Scrim Tuning:** Once the final `background.jpg` is live, adjust `.bg-scrim` opacity in `styles.css` (lines 110–116) to dial in contrast vs. background brightness.
4. **Compact Laptop Fold on Single-Card Days:** At `1280×800`, the `320 × 560 px` hero card places the bottom **Previous / Next** bar right near the `800px` fold; if you prefer the bottom nav completely above the fold on 800px-tall screens, change `40vh` to `36vh` in `.cards-container--single .prayer-card` (`styles.css`).
5. **Expected Pre-Upload 404 Network Entries:** Missing `.jpg` files produce standard `404` entries in browser DevTools Network logs while preloading; no broken image icons or JS errors appear visually, and logs clear automatically once images are uploaded.
6. **No Mobile Swipe Gestures:** Navigation relies on **Previous / Next** buttons, the day dropdown, and desktop keyboard arrows rather than horizontal touch-swipe gestures.
7. **QA Query Parameters:** `?date=YYYY-MM-DD` and `?day=1..21` remain active for previewing and deep-linking; remove them in `app.js` if strict date locking is ever desired.
