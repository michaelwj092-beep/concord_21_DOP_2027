# 21 Days of Prayer — Build Report

**Date of Build:** 2026-12-03  
**Project Root:** `/Users/mikeydubsj/Documents/21 DOP`  
**Scope:** Welcome popup Card 1 centerpiece, Day 1 single-card update, and dual-card `[prayer card left, special card right]` ordering verification.

---

## 1. Summary of All Three Changes Made

### 1. Welcome Popup — Card 1 Visual Centerpiece
- Added `<img id="welcome-modal-card-img" src="assets/card-01.jpg" alt="21 Days of Prayer — Card 01">` inside `.modal-card` in `index.html`, positioned above `.modal-body` while keeping all existing welcome text, service schedule details, top-right `✕` button, and `"Begin Praying →"` CTA untouched.
- Added `.modal-card img` styling in `styles.css` (`width: 100%`, `border-radius: 6px`, `display: block`, `margin-bottom: 16px`).
- Updated `.modal-card` in `styles.css` to explicitly set `max-height: 90vh` and `overflow-y: auto` so the taller modal scrolls smoothly on smaller screens.
- Added a graceful solid placeholder fallback (`#welcome-modal-card-placeholder`) wired in `app.js` so no broken image icon appears before `assets/card-01.jpg` is uploaded; once `assets/card-01.jpg` exists, the full-width `<img>` renders automatically.

### 2. Day 1 — Removed Card 1 (Single-Card View)
- Removed `card-01.jpg` (`kind: "logo"`, DOP Logo) from Day 1 (January 4) in `CAMPAIGN_DAYS` inside `app.js`.
- Day 1 now renders as a single-card day (`cards-container--single`) showing only its daily prayer card (`card-02.jpg` — *Belt of Truth*, `Ephesians 6:10-20`), leaving `card-01.jpg` exclusively for the welcome popup.
- Left all other 20 days and all date/navigation logic untouched.

### 3. Dual-Card Layout — Prayer Card Left, Special Card Right
- Audited all 4 remaining dual-card days in `CAMPAIGN_DAYS` (`app.js`) and verified in the browser that every dual-card day renders in exact `[prayer card LEFT, special card RIGHT]` order:
  - **Jan 7 (Day 4):** `[LEFT]` `card-05.jpg` (Shield of Faith) | `[RIGHT]` `card-06.jpg` (Hope Can't Wait)
  - **Jan 11 (Day 8):** `[LEFT]` `card-10.jpg` (Love) | `[RIGHT]` `card-11.jpg` (Revival at Concord)
  - **Jan 16 (Day 13):** `[LEFT]` `card-17.jpg` (Goodness) | `[RIGHT]` `card-16.jpg` (Scotland Church Plant)
  - **Jan 20 (Day 17):** `[LEFT]` `card-22.jpg` (Self-Control) | `[RIGHT]` `card-21.jpg` (Easter at Concord)
- No CSS changes were needed since `.cards-container--dual` already lays out cards left-to-right in array order.

---

## 2. Files Modified & What Changed in Each

### `index.html`
- **Welcome Modal (`.modal-card`):** Inserted `<img id="welcome-modal-card-img" src="assets/card-01.jpg" alt="21 Days of Prayer — Card 01">` and its hidden fallback `<div id="welcome-modal-card-placeholder" class="modal-card-placeholder" hidden>` directly above `.modal-body` (below `.modal-date`). All existing welcome text, schedule info, and buttons remain intact.

### `styles.css`
- **Welcome Modal (`.modal-card`):** Changed `max-height` to `90vh` with `overflow-y: auto`.
- **Modal Image & Fallback (`.modal-card img`, `.modal-card-placeholder`):** Added `.modal-card img { width: 100%; border-radius: 6px; display: block; margin-bottom: 16px; }` and `.modal-card-placeholder` styling matching the `2:3.5` earthy charcoal placeholder system.

### `app.js`
- **`CAMPAIGN_DAYS` Day 1 Entry (lines 26–43):** Removed the `card-01.jpg` (`kind: "logo"`) object so Day 1's `cards` array contains only `card-02.jpg` (`Belt of Truth`).
- **`initUiAdditions()` Welcome Modal Section (lines 925–943):** Added an image error/complete handler that hides `#welcome-modal-card-img` and reveals `#welcome-modal-card-placeholder` only if `assets/card-01.jpg` fails to load.

---

## 3. Decisions Made Where the Prompt Left Room for Judgment

1. **Preserving `card-02.jpg` on Day 1 instead of `card-06.jpg`:** Section 2 of the prompt mentioned Day 1 currently having `card-01.jpg` and `card-06.jpg`, whereas in `app.js` Day 1 actually held `card-01.jpg` (DOP Logo) and `card-02.jpg` (Day 1 — *Belt of Truth*), while `card-06.jpg` is the *Hope Can't Wait* special card on Day 4 (Jan 7). Removed `card-01.jpg` so Day 1 displays its true daily prayer card (`card-02.jpg` — *Belt of Truth*) as a single-card day without duplicating `card-06.jpg` or dropping `card-02.jpg`.
2. **Prioritizing `[prayer card, special card]` Role Order on Jan 16 & Jan 20:** Section 3 asked for `[prayer card, special card]` (prayer left, special right) and noted that the special cards (`06, 11, 16, 21`) are higher-numbered. Per the original card-to-day mapping, on Jan 16 (*Goodness* = `card-17.jpg`, *Scotland Church Plant* = `card-16.jpg`) and Jan 20 (*Self-Control* = `card-22.jpg`, *Easter at Concord* = `card-21.jpg`), the daily prayer card carries the higher card number. Kept `[prayer card, special card]` order (`kind: "daily"` left, `kind: "special"` right) so the layout rule **"prayer card on the left, special card on the right"** is honored on every dual-card day.
3. **Modal Image Placement & Missing-Image Placeholder:** Placed `<img src="assets/card-01.jpg">` below `.modal-date` and directly above `.modal-body` so the top-right `✕` close button stays unobstructed, and added a clean placeholder fallback while `assets/card-01.jpg` is not yet uploaded so visitors never see a broken image icon.

---

## 4. Issues Encountered & Items for Follow-Up

1. **Card Numbering Confirmation (Day 1, Jan 16, Jan 20):** Please confirm with your designer's final exported filenames:
   - Day 1 (Jan 4) is currently mapped to `card-02.jpg` (*Belt of Truth*). If the designer numbered Day 1 differently, update `filename` / `cardNumber` in `CAMPAIGN_DAYS[0]` in `app.js`.
   - Jan 16 (`card-17.jpg` daily / `card-16.jpg` special) and Jan 20 (`card-22.jpg` daily / `card-21.jpg` special) currently render prayer card left and special card right; if the designer later renumbers them so special cards are always the higher number, update those two entries in `app.js`.
2. **Un-uploaded `assets/card-01.jpg`:** Because `assets/card-01.jpg` is not yet in `assets/`, the welcome modal currently displays the clean `Card 01` placeholder fallback. Dropping `card-01.jpg` into `assets/` will automatically render the full-width card image inside the modal.
3. **Existing `build-report-2026-12-03.md` Overwritten:** Because two builds occurred on `2026-12-03` using the same `ai-audits/build-report-[YYYY-MM-DD].md` path, this report replaced the earlier same-day report.
