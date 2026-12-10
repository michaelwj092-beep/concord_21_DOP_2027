# 21 Days of Prayer — Build Report (Share Functionality Update)

**Date of Build:** 2026-12-03

## Summary of Both Changes

1. **Share Button Updated to Base URL (`#share-btn`):**
   - Updated `handleShareClick()` in `app.js` to share the clean base URL (`window.location.origin + window.location.pathname`) with title `"21 Days of Prayer | Concord"` instead of `window.location.href`.
   - Both the native Web Share API (`navigator.share`) and the clipboard fallback (`copyUrlToClipboard`) now use this parameter-free base URL so recipients always land on the welcome popup and auto-load today's card.

2. **Facebook Share Button Added (`#fb-share-btn`):**
   - Added a `"Share on Facebook"` button with an inline SVG Facebook `"f"`-in-rounded-square icon directly beside `"Share this day"` inside `.share-row`.
   - Styled with the exact same ghost/outline `.share-btn` styling (`1px solid rgba(232,224,204,0.3)` border, cream `#e8e0cc` text, transparent background, `6px` border-radius, `8px 16px` padding, `13px` font size).
   - Dynamically sets `href` to `https://www.facebook.com/sharer/sharer.php?u=` followed by the URL-encoded base URL, with `target="_blank"` and `rel="noopener noreferrer"`.

## Files Modified

- **`index.html` (`.share-row`):** Added `<a id="fb-share-btn" class="share-btn" target="_blank" rel="noopener noreferrer">` with inline SVG Facebook `"f"` icon and `"Share on Facebook"` label beside `#share-btn`.
- **`styles.css` (`.share-row`, `.share-btn`):** Added `align-items: center; flex-wrap: wrap; gap: 0.65rem;` to `.share-row`, and `text-decoration: none; line-height: 1.2;` to `.share-btn` so the `<button>` and `<a>` share buttons match identically in height and appearance.
- **`app.js` (`initUiAdditions()` — Share section):** Updated `handleShareClick()` to set `title = "21 Days of Prayer | Concord"` and `url = window.location.origin + window.location.pathname` (used by both `navigator.share` and the clipboard fallback), and populated `#fb-share-btn.href` with the Facebook sharer URL for the encoded base URL.

## Required Confirmations

- **Base URL with No Query Params Confirmed:** Verified in `app.js` and in the live browser at `http://localhost:8765/?date=2026-01-07`: both `#share-btn` and `#fb-share-btn` use `window.location.origin + window.location.pathname` (`http://localhost:8765/`), stripping all `?date=` / `?day=` / `?welcome=` query parameters. `#fb-share-btn` resolved to `https://www.facebook.com/sharer/sharer.php?u=http%3A%2F%2Flocalhost%3A8765%2F`.
- **Facebook Button Opens in New Tab Confirmed:** Verified `#fb-share-btn` is rendered with `target="_blank"` and `rel="noopener noreferrer"`, and clicking `#share-btn` displays the `"Link copied!"` toast with zero console errors while keeping the full desktop view inside `1280×800`.
