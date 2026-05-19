# Shelfmarks

BYOC (Bring Your Own Cloud) bookmark manager. Zero backend — all interactions are client-side via OAuth2. Users store bookmarks in their own Google Drive (`appDataFolder`) or OneDrive (`approot`), both hidden from the user's file browser.

## Monorepo Layout

| Package | Purpose |
|---|---|
| `packages/shared` | Types, Jotai atoms, storage drivers (Google/OneDrive), auth helpers, TanStack Query hooks, merge algorithm |
| `packages/ui` | Presentational React components using react-box |
| `apps/web` | Vite React SPA for GitHub Pages (HashRouter) |
| `apps/extension` | Chrome MV3 extension with Side Panel API |

## Package Manager

Always use **npm workspaces** (npm 7+). Never use pnpm or yarn in this repo.

- `npm install` at root installs all workspaces
- `npm run dev -w @shelfmarks/web` to run a specific workspace
- Internal deps use `"*"` version — npm resolves them from the workspace

## react-box Rules

- Import `Flex`, `Grid`, `Box`, `Button`, `P`, `Span`, `Link`, `H1`–`H6` from `@cronocode/react-box`
- **Never** `<Box display="flex">` — use `<Flex>` directly
- **Never** `style={{}}` inline — use react-box props
- Spacing divisor: `p={4}` = 1rem, `p={2}` = 0.5rem (divide prop value by 4)
- Font sizes: `fontSize={14}` = 14px (divide by 16 for rem)
- HTML attributes go in a `props` object: `<Button props={{ type: 'submit' }}>`

## Auth & Token Security

- OAuth tokens live **only** in Jotai `authAtom` (in-memory, cleared on page unload)
- **Never** `localStorage.setItem('token', ...)` or store access tokens anywhere persistent
- Only `shelfmarks_provider` ('google' | 'onedrive') is written to `localStorage`
- MSAL uses `cacheLocation: 'sessionStorage'` — its own cache is session-only
- Chrome extension uses `chrome.identity.getAuthToken` instead of the GIS popup

## Deletion Sync (Tombstone Pattern)

Deleting a bookmark does NOT remove it from `bookmarks.json`. Instead:
- Set `deleted: true` and `deletedAt: new Date().toISOString()` on the item
- The merge algorithm (`packages/shared/src/merge.ts`) propagates deletions to all clients
- Tombstones older than 7 days are purged during each merge pass
- `activeBookmarks(file)` / `activeFolders(file)` are the only filters used in UI

## Sync

- TanStack Query `refetchInterval: 30_000` on both web and extension
- Do not lower — Google Drive API has per-user quota limits
- Merge on every fetch: `mergeFn(cachedLocal, remoteFetched)`

## Running the Project

```sh
npm install          # install all workspaces
npm run dev          # start all dev servers in parallel
npm run typecheck    # typecheck all packages
npm run build        # build all packages
```
