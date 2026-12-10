# 21 Days of Prayer — Build Report

**Project Root:** `/Users/mikeydubsj/Documents/21 DOP`  
**Build Type:** Static single-page web application (vanilla HTML, CSS, JavaScript — zero build tools or external JS dependencies)

---

## 1. Page Structure & Date Logic Summary

### Page Structure (`index.html` & `styles.css`)
The site is organized into four visual layers inside a single `index.html` entry point:

1. **Full-Page Background Layer (`.bg-layer`)**
   - Fixed full-viewport backdrop that attempts to load `background.jpg` from `CONFIG.ASSET_BASE_URL`.
   - Falls back cleanly to a dark atmospheric gradient (`#242b3a` → `#131720` → `#0d1017`) until `background.jpg` is provided, overlaid with a readability scrim (`.bg-scrim`) so typography stays legible over any photo.
2. **Site Header (`.site-header`)**
   - Max width `1260px`, frosted translucent backdrop (`backdrop-filter: blur(14px)`).
   - Contains the campaign lockup (`January 4 – 24` / `21 Days of Prayer`), a contextual **Back to Today** (or **Campaign Notice**) button, a **Jump to a day…** dropdown selector for all 21 days (dual-card days marked with `★`), and a 2px campaign progress bar along the bottom edge.
3. **Main Centered Stage (`.main-stage`)**
   - **Holding View (`#holding-view`):** Displayed automatically on load when today's date falls outside January 4–24, showing a neutral pre-campaign or post-campaign message plus a **Preview Day 1** / **Browse the 21 Days** button.
   - **Active Day View (`#day-view`):** Displays the calendar date and day count (`Day X of 21`), an optional special-focus badge on dual-card days, the centered card grid (`#cards-container`), and **Previous / Next** navigation with a `X / 21` indicator.
4. **Card Format & Responsive Breakpoints (`2:3.5` Vertical Business-Card Ratio)**
   - **Card Visual Frame (`.card-media`):** Locked to `aspect-ratio: 2 / 3.5` (height = 1.75× width) across every viewport so vertical business-card artwork renders as the hero without distortion or cropping (`object-fit: contain`).
   - **Single-Card Days (Desktop `> 820px`):** `max-width: 1040px` horizontal split card with a hero card column of `clamp(310px, 40vh, 400px)` (`320 × 560 px` at `1280×800`, scaling up to `400 × 700 px` on large desktops) paired with scaled editorial typography (`card-title` up to `2.7rem`, `card-prompt` up to `1.18rem`).
   - **Dual-Card Days (Desktop `> 1040px`):** `max-width: 1220px` equal 2-column grid (`gap: 1.75rem`) where each card uses a balanced side-by-side split (`clamp(235px, 31vh, 290px)` card media — `248 × 434 px` each at `1280×800`) so both full cards and their prayer points sit comfortably above the fold without feeling cramped.
   - **Medium Screens (`821px – 1040px`):** Dual cards remain side by side in 2 columns, switching internally to a centered framed `2:3.5` card (`width: min(calc(100% - 2.5rem), 290px)`) above the prayer text.
   - **Mobile & Small Tablets (`≤ 820px`):** Both single- and dual-card days stack vertically (`max-width: 520px`) with each `2:3.5` vertical card framed at `clamp(235px, 68vw, 300px)` (`265 × 464 px` on a `390×844` phone), rounded corners, and subtle elevation shadow — full and readable without excessive scrolling and zero horizontal overflow.

### Date Logic (`app.js`)
- **Effective Date (`getEffectiveToday()`):** Uses the browser's local date (`new Date()`), with optional URL query overrides `?date=YYYY-MM-DD` (simulates today's date for QA/testing) and `?day=1..21` (direct link to any campaign day).
- **Campaign Window (`resolveCampaignStatus()`):**
  - Default year-agnostic mode (`CONFIG.CAMPAIGN_YEAR = null`):
    - **Jan 1–3** → `"before"` (pre-campaign holding screen)
    - **Jan 4–24** → `"active"` (automatically displays `dayIndex = dayOfMonth - 4`)
    - **Jan 25–Dec 31** → `"after"` (post-campaign holding screen)
  - Optional year-specific mode (e.g., `CONFIG.CAMPAIGN_YEAR = 2027`): compares full dates against `YYYY-01-04` and `YYYY-01-24`.

---

## 2. Full List of Components, Features & Card Mappings Built

### Components & Interactive Features
1. **Automatic Daily Card Loader** — Detects today's calendar date on load and renders the matching day's card(s) or neutral holding screen.
2. **Pre- & Post-Campaign Holding Screen** — Neutral notice when before Jan 4 (*"21 Days of Prayer Begins Soon"*) or after Jan 24 (*"21 Days of Prayer Has Concluded"*), with a button to browse all 21 days manually.
3. **Graceful Solid Placeholder Cards** — Renders a solid muted `2:3.5` card displaying card number, day number, date, and theme title whenever an image is missing or fails to load. Uses off-DOM `new Image()` preloading so broken image icons never appear.
4. **Single-Card Hero View** — Prominent centered split layout for the 16 single-card days.
5. **Dual-Card Side-by-Side View** — Equal-weight 2-column desktop layout (stacked cleanly on mobile) for the 5 dual-card days, visually distinguishing Special Campaign cards with a sage-teal accent top bar, border tint, campaign badge (`Special Focus · <Campaign Name>`), and 3-point prayer list.
6. **Manual Navigation Controls** — **Previous / Next** buttons with adjacent day labels and boundary disabling on Day 1 / Day 21, **Jump to a day…** header `<select>`, contextual **Back to Today** / **Campaign Notice** button, campaign progress bar, and keyboard `←` / `→` arrow navigation.
7. **Accessibility & Motion Support** — `aria-live="polite"` main region, semantic `<header>`, `<main>`, `<nav>`, `<article>` structure, accessible placeholder `role="img"` labels, keyboard focus rings, and `prefers-reduced-motion` support.
8. **QA Preview Query Parameters** — `?date=YYYY-MM-DD` and `?day=1..21` for direct testing without editing code.

### Complete 26-Card & 21-Day Mapping

| Card # | Image File | Assigned Date | Campaign Day | Card Type | Theme / Title | Scripture / Notes | Day Layout |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| 01 | `card-01.jpg` | January 4 | Day 1 | Campaign Logo | DOP Logo (21 Days of Prayer) | Paired with Day 1 daily card | **Dual-Card** |
| 02 | `card-02.jpg` | January 4 | Day 1 | Daily Prayer | Belt of Truth | Ephesians 6:10-20 | **Dual-Card** |
| 03 | `card-03.jpg` | January 5 | Day 2 | Daily Prayer | Breastplate of Righteousness | Ephesians 6:10-20 | Single-Card |
| 04 | `card-04.jpg` | January 6 | Day 3 | Daily Prayer | Shoes of Readiness | Ephesians 6:10-20 | Single-Card |
| 05 | `card-05.jpg` | January 7 | Day 4 | Daily Prayer | Shield of Faith | Ephesians 6:10-20 | **Dual-Card** |
| 06 | `card-06.jpg` | January 7 | Day 4 | Special Campaign | Hope Can't Wait | 3 special prayer points | **Dual-Card** |
| 07 | `card-07.jpg` | January 8 | Day 5 | Daily Prayer | Helmet of Salvation | Ephesians 6:10-20 | Single-Card |
| 08 | `card-08.jpg` | January 9 | Day 6 | Daily Prayer | Sword of the Spirit | Ephesians 6:10-20 | Single-Card |
| 09 | `card-09.jpg` | January 10 | Day 7 | Daily Prayer | Proclaim the Kingdom | Colossians 3:12-17 | Single-Card |
| 10 | `card-10.jpg` | January 11 | Day 8 | Daily Prayer | Love | Galatians 5:22-24 | **Dual-Card** |
| 11 | `card-11.jpg` | January 11 | Day 8 | Special Campaign | Revival at Concord | 3 special prayer points | **Dual-Card** |
| 12 | `card-12.jpg` | January 12 | Day 9 | Daily Prayer | Joy | John 15:9-11 | Single-Card |
| 13 | `card-13.jpg` | January 13 | Day 10 | Daily Prayer | Peace | Isaiah 26:3 | Single-Card |
| 14 | `card-14.jpg` | January 14 | Day 11 | Daily Prayer | Patience | 1 Corinthians 15:58 | Single-Card |
| 15 | `card-15.jpg` | January 15 | Day 12 | Daily Prayer | Kindness | Titus 3:3-7 | Single-Card |
| 16 | `card-16.jpg` | January 16 | Day 13 | Special Campaign | Scotland Church Plant | 3 special prayer points (paired with `card-17.jpg`) | **Dual-Card** |
| 17 | `card-17.jpg` | January 16 | Day 13 | Daily Prayer | Goodness | Matthew 5:16 (paired with `card-16.jpg`) | **Dual-Card** |
| 18 | `card-18.jpg` | January 17 | Day 14 | Daily Prayer | Proclaim the Kingdom | Acts 2:42 | Single-Card |
| 19 | `card-19.jpg` | January 18 | Day 15 | Daily Prayer | Faithfulness | Galatians 6:9-10 | Single-Card |
| 20 | `card-20.jpg` | January 19 | Day 16 | Daily Prayer | Gentleness | 1 Peter 3:14-17 | Single-Card |
| 21 | `card-21.jpg` | January 20 | Day 17 | Special Campaign | Easter at Concord | 3 special prayer points (paired with `card-22.jpg`) | **Dual-Card** |
| 22 | `card-22.jpg` | January 20 | Day 17 | Daily Prayer | Self-Control | Proverbs 25:28 (paired with `card-21.jpg`) | **Dual-Card** |
| 23 | `card-23.jpg` | January 21 | Day 18 | Daily Prayer | Reach Others | 1 John 3:18 | Single-Card |
| 24 | `card-24.jpg` | January 22 | Day 19 | Daily Prayer | Grow in Community | Hebrews 10:23-25 | Single-Card |
| 25 | `card-25.jpg` | January 23 | Day 20 | Daily Prayer | Serve Christ | Colossians 3:23-24 | Single-Card |
| 26 | `card-26.jpg` | January 24 | Day 21 | Daily Prayer | Proclaim the Kingdom | Romans 10:13-15 | Single-Card |

---

## 3. File Dependencies

### Project Files
| File | Type | Purpose |
| :--- | :--- | :--- |
| `index.html` | HTML | Single-page markup, metadata, font links, and DOM anchors |
| `styles.css` | CSS | Responsive layout, `2:3.5` vertical card frames, dark scrim, dual-card styling, and placeholders |
| `app.js` | JavaScript | `CONFIG`, full 21-day/26-card dataset, date logic, off-DOM image preloading, rendering, and navigation |
| `assets/README.md` | Markdown | Asset drop-in instructions (not loaded at runtime) |

### External Resources (Optional with System Fallbacks)
| Resource | Type | Purpose |
| :--- | :--- | :--- |
| Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`) | External CSS / Webfonts | Editorial serif + sans-serif pairing; falls back gracefully to `Georgia` / system sans-serif if offline |

### Image Assets (To Be Supplied by Designer)
Resolved relative to `CONFIG.ASSET_BASE_URL` in `app.js` (default `./assets`):
- `assets/background.jpg` (1 full-page background image)
- `assets/card-01.jpg` through `assets/card-26.jpg` (26 vertical `2:3.5` prayer card images)

---

## 4. Assumptions Made During the Build

1. **Vertical Business-Card Artwork (`2:3.5`):** Configured `.card-media` to exact `aspect-ratio: 2 / 3.5` and loaded images with `object-fit: contain` so vertical designer cards fill the frame cleanly with zero cropping.
2. **Local Default Asset Path:** Set `CONFIG.ASSET_BASE_URL` to `./assets` so dropping images into the local folder works immediately, while making CDN migration a single-line change.
3. **Jan 4 DOP Logo Card (`card-01.jpg`) Copy:** Added a concise welcoming subtitle (`Campaign Kickoff · January 4 – 24`) and brief intro line beside `card-01.jpg` so both Jan 4 cards have balanced visual weight.
4. **Special Card Prayer Points:** Split the three sentences of each special campaign card into a 3-item bulleted list while keeping the exact provided copy and capitalization verbatim.
5. **Manual Browsing Outside Jan 4–24:** Included **Browse the 21 Days** / **Preview Day 1** on the holding screen and a header day picker so staff and visitors can preview or revisit days outside the campaign window while still defaulting to the holding screen on load.
6. **Year-Agnostic Mode by Default:** Left `CONFIG.CAMPAIGN_YEAR` as `null` so the page works automatically every January without annual code updates.
7. **Client-Side Local Clock:** Date resolution relies on the user's local browser clock (`new Date()`) so the site remains 100% static with no backend dependency.

---

## 5. Known Limitations & Items to Update Later

1. **Upload Designer Assets / Set CDN URL:** `assets/background.jpg` and `assets/card-01.jpg`–`assets/card-26.jpg` are placeholders until uploaded into `assets/` or pointed to via `CONFIG.ASSET_BASE_URL` in `app.js` (line 12).
2. **Optional Specific Campaign Year (`CONFIG.CAMPAIGN_YEAR`):** If promoting the page in December ahead of a January launch, set `CONFIG.CAMPAIGN_YEAR` in `app.js` (e.g., `2027`) so December visitors see *"21 Days of Prayer Begins Soon"* rather than *"Has Concluded"*.
3. **Background Scrim Calibration:** After adding the final `background.jpg`, review `.bg-scrim` in `styles.css` (lines 110–116) to fine-tune background visibility vs. foreground contrast.
4. **Single-Card Bottom Nav on Compact Laptop Screens:** On `1280×800` viewports, the hero single-card visual (`320 × 560 px`) places the bottom **Previous / Next** bar right around the `800px` fold; slightly reducing `40vh` in `.cards-container--single .prayer-card` (e.g., to `36vh`) will pull the nav fully above the fold on shorter laptops if preferred.
5. **Expected Pre-Upload 404 Network Logs:** Until each `.jpg` exists, browser DevTools will show standard HTTP `404` responses from the off-DOM image preloader. Visually there are no broken image icons or JS runtime errors, and the `404`s clear automatically once files are uploaded.
6. **No Touch-Swipe Gestures:** Mobile navigation uses the **Previous / Next** buttons and the **Jump to a day…** dropdown; swipe gestures are not implemented.
7. **Preview Query Parameters:** `?date=YYYY-MM-DD` and `?day=1..21` remain active for convenient QA and direct sharing; disable them in `getEffectiveToday()` / `init()` in `app.js` if strict date locking is ever required.
