# @shelfmarks/extension

Chrome MV3 extension with Side Panel API. Deployed as a loadable unpacked extension from `dist-ext/`.

## MV3 Constraints

- Service worker is event-driven — no persistent state or DOM access
- No remote code execution — all scripts are bundled at build time
- `chrome.identity.getAuthToken` is used for Google auth (replaces GIS popup which is blocked in extensions)
- MSAL popup still works in extension windows (popup windows are allowed in MV3)

## Auth Difference from Web App

The extension uses `useExtensionAuth` (in `src/panel/ExtensionAuthAdapter.tsx`), NOT `useAuth` from `@shelfmarks/shared`. Key differences:

- Google: `chrome.identity.getAuthToken({ interactive: true })` → token → Jotai `authAtom`
- Logout Google: `chrome.identity.removeCachedAuthToken` before clearing atom
- OneDrive: MSAL `loginPopup` (same as web, works in extension)

The `manifest.json` `oauth2.client_id` must match your Google OAuth client ID for `chrome.identity` to work.

## Build

```sh
npm run build -w @shelfmarks/extension
# Output: apps/extension/dist-ext/
```

Load unpacked extension in Chrome:
1. Go to `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked" → select `apps/extension/dist-ext/`

## File References in manifest.json

manifest.json paths are relative to the extension root (`dist-ext/`):
- `side_panel.default_path: "panel.html"` → `dist-ext/panel.html`
- `background.service_worker: "background.js"` → `dist-ext/background.js`

The `vite-plugin-static-copy` copies `manifest.json` to `dist-ext/` during build.
