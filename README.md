# Salla SEO Generator - Wafeer

Lightweight Chrome/Edge extension that generates SEO-optimized product copy for Salla stores using the OpenRouter AI API.

## Features

- Generate long product descriptions (800–1200 words) and SEO metadata (title, URL, description).
- Preview and copy generated content from the extension popup.
- Content script helpers to auto-fill Salla product fields when invoked.

## Installation (Developer / local)

1. Open Chrome or Edge and navigate to `chrome://extensions`.
2. Enable "Developer mode".
3. Click "Load unpacked" and select this repository folder.

## Usage

1. Click the extension icon to open the popup.
2. Enter the product name and click `توليد محتوى SEO` (Generate SEO Content).
3. Wait for generation (powered by the OpenRouter model). Generated SEO Title, URL, Page Description and Product Description will appear.
4. Use individual copy buttons or `نسخ كل المحتوى` (Copy All) to copy results to clipboard.

Note: The popup stores the last generated result in local storage.

## Files overview

- `manifest.json` — Extension manifest (v3) and permissions.
- `background.js` — Service worker; sends requests to OpenRouter and returns JSON. Replace the API key here before use.
- `popup.html` / `popup.js` — Popup UI and logic for generating, storing and copying results.
- `content.js` — Helpers for interacting with Salla product page fields (finding inputs and setting React-controlled inputs). Listens for `GET_PRODUCT_NAME` and `FILL_DATA` messages.

## Security / Configuration

- The repository currently contains a hard-coded `OPENROUTER_API_KEY` in `background.js`. Replace this value with your own key before installing, and do not publish keys in public repositories.
- Permissions used: `activeTab`, `storage`, and host permission to `https://openrouter.ai/*` (for API calls).

## Development notes

- No external build step required — this is plain JS/HTML/CSS.
- To enable the auto-fill flow: open the Salla product editor page, then send messages from a script or the extension (not implemented in popup by default) to trigger `FILL_DATA` in `content.js`.

## License

MIT-style (no license file included; add one if needed).

---

If you'd like, I can: (1) remove the embedded API key and show a safer configuration, (2) add a button to the popup that sends `FILL_DATA` to the active Salla tab, or (3) prepare a quick commit with these changes.
