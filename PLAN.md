# Shelfmarks — Road to Summit

Each phase is a shippable milestone. Complete one before climbing to the next.
Legend: ✅ done · 🔨 in progress · ⬜ not started

---

## Base Camp — Foundation is laid
> The monorepo exists, types compile, storage drivers are wired up. Nothing visible yet, but the ground is solid.

- ✅ Monorepo scaffolded (npm workspaces: `shared`, `ui`, `web`, `extension`)
- ✅ TypeScript types defined (`Bookmark`, `Folder`, `BookmarkFile`) in `packages/shared/src/types.ts`
- ✅ Google Drive storage driver (`packages/shared/src/storage/google-drive.ts`)
- ✅ OneDrive storage driver (`packages/shared/src/storage/onedrive.ts`)
- ✅ Merge algorithm with tombstone pattern (`packages/shared/src/merge.ts`)
- ✅ Jotai atoms scaffolded (`packages/shared/src/atoms.ts`)
- ✅ TanStack Query hooks scaffolded (`packages/shared/src/hooks/useBookmarks.ts`)
- ✅ UI component shells created (`BookmarkCard`, `BookmarkList`, `SearchBar`, etc.)
- ⬜ `npm run typecheck` passes with zero errors across all packages
- ⬜ `npm run dev` starts without crashing

---

## Camp 1 — Web App Works End-to-End
> A real user can sign in with Google, add a bookmark, reload the page, and see it still there.

- ⬜ Google OAuth2 login flow works in browser (GIS popup → token in Jotai atom)
- ⬜ `useBookmarks` reads from and writes to Google Drive `appDataFolder`
- ⬜ Add bookmark form: title + URL required, tags optional
- ⬜ Bookmark list renders with favicon, title, URL
- ⬜ Delete bookmark (tombstone, not hard delete)
- ⬜ Edit bookmark (title, URL, tags)
- ⬜ Auto-sync every 30 s with merge on fetch
- ⬜ Auth screen shown when not signed in; dashboard shown when signed in
- ⬜ Sign out clears token from memory, shows auth screen
- ⬜ Deploy to GitHub Pages (`apps/web` → `gh-pages` branch)

**Milestone:** share the GitHub Pages URL with someone and they can use it.

---

## Camp 2 — OneDrive + Folders
> Users who live in the Microsoft ecosystem have full parity. Power users can organise bookmarks into folders.

- ⬜ Microsoft OAuth2 / MSAL login flow works
- ⬜ OneDrive `approot` read/write works end-to-end
- ⬜ Provider selector on auth screen (Google / Microsoft)
- ⬜ `localStorage` persists only `shelfmarks_provider`; on reload, skips to correct auth
- ⬜ Create folder
- ⬜ Move bookmark into folder
- ⬜ FolderTree sidebar renders and filters the list
- ⬜ Delete folder (tombstones all children)
- ⬜ Breadcrumb navigation inside folders

---

## Camp 3 — Search, Keyboard, Polish
> The app feels fast and native. You never need to reach for the mouse.

- ⬜ Instant fuzzy search (title, URL, tags, folder name)
- ⬜ Keyboard navigation: `↑` / `↓` to move through results, `Enter` to open, `Esc` to clear
- ⬜ `/` or `Cmd+K` focuses the search bar from anywhere in the app
- ⬜ Tag autocomplete when adding/editing a bookmark
- ⬜ Tag filter chips below search bar
- ⬜ Favicons fetched and cached (Google favicon service fallback)
- ⬜ Empty state illustrations (no bookmarks, no search results)
- ⬜ Skeleton loaders while fetching from Drive
- ⬜ Toast notifications for add / delete / error
- ⬜ Dark mode / light mode toggle (respects system preference by default)
- ⬜ Responsive layout for mobile browsers

---

## Camp 4 — Browser Extension
> Saving a bookmark takes one click from any tab. The extension is the daily driver.

- ⬜ Chrome MV3 extension builds and loads unpacked in developer mode
- ⬜ Side Panel opens with the full bookmark UI (reuses `packages/ui`)
- ⬜ Auth inside the extension via `chrome.identity.getAuthToken` (Google) and MSAL popup (Microsoft)
- ⬜ "Save this tab" button in the panel (pre-fills title + URL from active tab)
- ⬜ Right-click context menu → "Save to Shelfmarks"
- ⬜ Badge on extension icon shows count of bookmarks added today
- ⬜ Extension syncs with the same `bookmarks.json` as the web app (shared storage driver)
- ⬜ Firefox sidebar port (Manifest V2 compatible)
- ⬜ Publish to Chrome Web Store
- ⬜ Publish to Firefox Add-ons (AMO)

---

## Camp 5 — Import / Export
> Users can migrate from their existing browser bookmarks and take their data anywhere.

- ⬜ Import from browser HTML export (Chrome / Firefox / Safari format)
- ⬜ Duplicate detection during import (same URL → skip or merge)
- ⬜ Export to Netscape HTML bookmarks file (browser-importable)
- ⬜ Export to JSON (raw `bookmarks.json` download)
- ⬜ Import progress indicator for large bookmark files

---

## Camp 6 — macOS Native App
> Shelfmarks lives in the menu bar. One hotkey, instant access, no browser needed.

- ⬜ Decide tech stack: Tauri (Rust + React, cross-platform, smaller binary) vs Swift/SwiftUI (best App Store integration)
- ⬜ Scaffold `apps/macos` workspace
- ⬜ Menu bar icon + dropdown panel (renders the same React UI or native equivalent)
- ⬜ Global hotkey (e.g. `⌥Space`) opens / closes the panel
- ⬜ Spotlight-style search overlay mode
- ⬜ One-click "Save frontmost browser tab" via AppleScript / Accessibility API
- ⬜ System appearance: light / dark / auto
- ⬜ macOS Share Sheet extension (share from Safari/Chrome → Shelfmarks)
- ⬜ App sandboxed + notarized (required for App Store)
- ⬜ Submitted to Mac App Store

---

## Camp 7 — Windows Native App
> Same experience on Windows. System tray, keyboard shortcut, Store listing.

- ⬜ Scaffold `apps/windows` workspace (Tauri reuses most of Camp 6 work)
- ⬜ System tray icon + flyout panel
- ⬜ Global hotkey opens the panel
- ⬜ Windows Share target (share from Edge/Chrome → Shelfmarks)
- ⬜ MSIX package signed for Microsoft Store
- ⬜ Submitted to Microsoft Store

---

## Camp 8 — Distribution & Open Source
> Anyone can install it free from the command line. The project is public and welcoming.

- ⬜ `LICENSE` file: Commons Clause + MIT (open-source, author-exclusive app store sales)
- ⬜ Homebrew tap `homebrew-shelfmarks` with formula for macOS binary
- ⬜ `winget` manifest submitted to `microsoft/winget-pkgs`
- ⬜ `CONTRIBUTING.md` with dev setup guide
- ⬜ GitHub Actions CI: typecheck + build on every PR
- ⬜ GitHub Actions release: tag → build binaries → attach to GitHub Release

---

## Summit — Public Launch
> The product is live, discoverable, and people are using it.

- ⬜ Landing page (can be `apps/web` home route or a separate static site)
- ⬜ Custom domain purchased and pointed at GitHub Pages
- ⬜ App Store product pages with screenshots and description
- ⬜ "What's new" / changelog page
- ⬜ Basic analytics (self-hosted Plausible or Fathom — privacy-first)
- ⬜ Public launch post

---

## After the Summit
Ideas for after v1 ships — do not build these early.

- Shared collections (read-only public shelf URL)
- iOS / Android companion app
- Safari extension
- Raycast extension
- AI-powered auto-tagging
- Browser history import
