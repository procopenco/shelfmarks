# Shelfmarks

> A beautiful, native bookmark manager — your browser's bookmarks, done right.

Shelfmarks replaces the browser bookmark experience with a fast, keyboard-driven, native app that lives in your menu bar (macOS) or system tray (Windows). Bookmarks are stored as JSON in your own **Google Drive** or **OneDrive** — zero backend, zero vendor lock-in, zero subscription.

## Platforms

| Platform | Distribution |
|---|---|
| macOS native app | Mac App Store (paid) · `brew install shelfmarks` (free) |
| Windows native app | Microsoft Store (paid) · `winget install shelfmarks` (free) |
| Browser extension | Chrome Web Store · Firefox Add-ons (free) |
| Web app | GitHub Pages → custom domain (free) |

Open-source under a [Commons Clause](https://commonsclause.com/) license: free to use, fork, and distribute, but **only the author may sell it in app stores**.

---

## Feature Checklist

### Core Bookmark Management
- [ ] Add bookmark (title, URL, tags, folder)
- [ ] Edit bookmark
- [ ] Delete bookmark (tombstone sync pattern)
- [ ] Folder / collection support
- [ ] Drag-and-drop reordering
- [ ] Bulk actions (move, delete, export)
- [ ] Import from browser (Chrome/Firefox/Safari HTML export)
- [ ] Export to browser-compatible HTML

### Search & Navigation
- [ ] Instant fuzzy search across title, URL, tags
- [ ] Keyboard-driven navigation (arrow keys, Enter, Esc)
- [ ] Global hotkey to open the panel (macOS/Windows)
- [ ] Search filters: folder, tag, date added, domain

### Sync (BYOC)
- [ ] Google Drive storage (`appDataFolder`)
- [ ] OneDrive storage (`approot`)
- [ ] Real-time conflict-free merge (last-write-wins + tombstones)
- [ ] Multi-device sync indicator
- [ ] Offline support with queue-and-replay

### Native macOS App
- [ ] Menu bar icon + dropdown panel (like Maccy)
- [ ] Side panel / main window mode
- [ ] macOS Share Sheet extension (share from Safari/Chrome directly)
- [ ] Spotlight-style search overlay
- [ ] System appearance (light/dark/auto)
- [ ] Mac App Store release (sandboxed, notarized)

### Native Windows App
- [ ] System tray icon + flyout panel
- [ ] WinUI 3 or Electron shell (TBD)
- [ ] Windows Share target integration
- [ ] Microsoft Store release (MSIX package)

### Browser Extension
- [ ] Chrome MV3 side panel
- [ ] Firefox sidebar
- [ ] One-click save current tab
- [ ] Right-click → "Save to Shelfmarks"
- [ ] Badge showing unread / recently added count
- [ ] Popup quick-search

### Web App (GitHub Pages)
- [ ] Full bookmark manager UI in browser
- [ ] OAuth2 login (Google / Microsoft)
- [ ] Responsive layout (desktop + mobile)
- [ ] PWA / installable
- [ ] Custom domain (post-launch)

### UI & Polish
- [ ] Consistent design system (react-box)
- [ ] Smooth animations / transitions
- [ ] Favicon fetching and display
- [ ] Tag autocomplete
- [ ] Empty state illustrations
- [ ] Onboarding flow (first run, connect storage)
- [ ] Keyboard shortcut cheat-sheet

### Auth & Security
- [ ] Google OAuth2 (PKCE, token in-memory only)
- [ ] Microsoft OAuth2 / MSAL
- [ ] Token never written to localStorage
- [ ] Revoke access / sign out

### Monetisation & Licensing
- [ ] Commons Clause license (open source, author-exclusive app store sales)
- [ ] Mac App Store submission
- [ ] Microsoft Store submission
- [ ] Brew formula (`homebrew-shelfmarks` tap)
- [ ] Winget manifest

---

## Development

```sh
npm install            # install all workspaces
npm run dev            # start all dev servers in parallel
npm run typecheck      # typecheck all packages
npm run build          # production build
```

See [CLAUDE.md](CLAUDE.md) for architecture details and coding conventions.
