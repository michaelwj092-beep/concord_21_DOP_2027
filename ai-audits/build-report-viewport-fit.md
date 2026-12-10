# 21 Days of Prayer — Build Report (Desktop Single-Viewport Fit)

**Date of Build:** 2026-12-03

## What Was Changed

### `styles.css`
Added a desktop single-viewport layout block (`@media (min-width: 1024px)`) and updated the tablet breakpoint from `1040px` to `1023px` so every desktop screen `1024px+` fits inside one viewport with zero vertical scrolling while mobile/tablet layouts remain naturally scrollable:

- **Viewport Lock (`.page-shell`, `.main-stage`, `#day-view`):** Constrained `.page-shell` to `height: 100vh; max-height: 100vh; overflow: hidden;` and `#day-view` to `height: 100%; max-height: calc(100vh - 132px); justify-content: space-between;` so the day header sits at the top, cards center in the flexible middle band, and the Share button and Prev/Next navigation stay anchored at the bottom.
- **Viewport-Relative `2:3.5` Card Scaling (`.card-media`):** Switched desktop card grid columns to `auto 1fr` and sized `.card-media` relative to viewport height (`height: calc(100vh - 330px); max-height: calc(100vh - 330px); width: auto; aspect-ratio: 2 / 3.5;` on single-card days and `calc(100vh - 340px)` on dual-card days) so the vertical `2:3.5` aspect ratio is preserved automatically at any desktop height.
- **Constrained Content Panel (`.card-body`):** Set matching `max-height` (`calc(100vh - 330px)` single / `calc(100vh - 340px)` dual) with `overflow-y: auto` so longer text never pushes navigation off screen.
- **Zero JS Changes:** `index.html` and `app.js` were not modified.

## Single-Viewport Verification at `1280×800`

Confirmed live in the browser at `1280×800` (and `1024×768`) with zero JS console errors, zero vertical scrolling, and zero horizontal overflow:

- **Single-Card Day (`?date=2026-01-04`, `1280×800`):**
  - `body`: `1280 × 800 px` (`y: 0..800`)
  - `#site-logo`: `120 × 67.5 px` (`y: 16..83.5`)
  - `.day-header`: `1040 × 46.86 px` (`y: 103.5..150.36`)
  - `.card-media`: `268.57 × 470 px` (`y: 165.63..635.63`, exact `1.75` = `2:3.5` ratio)
  - `.card-body`: `726.63 × 196.15 px` (`y: 302.55..498.70`)
  - `#share-btn`: `146.81 × 34.5 px` (`y: 650.89..685.39`)
  - `.day-nav`: `1040 × 51.63 px` (`y: 697.39..749.02`)
  - `.site-footer`: `1280 × 38.98 px` (`y: 761.02..800.00`)
- **Dual-Card Day (`?date=2026-01-20`, `1280×800`):**
  - `body`: `1280 × 800 px` (`y: 0..800`)
  - Both `.card-media` elements: `262.84 × 459.98 px` side by side (`y: 170.63..630.62`, exact `1.75` = `2:3.5` ratio), with both `.card-body` panels, `#share-btn`, `.day-nav`, and `.site-footer` completely visible within `0..800 px`.
- **Compact Desktop (`?date=2026-01-07`, `1024×768`):**
  - Confirmed dual-card layout also fits entirely within `1024 × 768 px` with zero vertical or horizontal overflow.
