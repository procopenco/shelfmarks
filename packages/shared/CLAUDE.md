# @shelfmarks/shared

Zero-UI shared logic: types, Jotai atoms, storage drivers, auth helpers, TanStack Query hooks, and the merge algorithm.

## Rules

- **No React component imports** — this package must remain importable by the Chrome extension service worker which has no DOM. Hooks and atoms are fine (they only reference React types).
- **No CSS or styling** — presentational concerns belong in `packages/ui`

## Merge Algorithm (`src/merge.ts`)

The single JSON file (`bookmarks.json`) is the shared database across all clients. Sync works by fetching remote, merging with local cache, and writing back on mutation.

**Tombstone pattern for deletions:**
- `deleted: true` + `deletedAt: ISO8601` marks an item as deleted
- Merge rule: tombstone wins if `deletedAt > otherSide.updatedAt` (deletion happened after the last edit seen by that side)
- Tombstones older than 7 days are purged during every merge pass
- `activeBookmarks()` / `activeFolders()` are the only views consumed by UI

**Conflict resolution:**
- Non-deleted items: last `updatedAt` wins (last-write-wins)
- Simultaneous creates: different UUIDs → both survive → UI shows duplicates

## Auth Security

- `authAtom` holds the access token in Jotai memory only — it is never written to `localStorage` or `sessionStorage` manually
- `localStorage.setItem('shelfmarks_provider', ...)` is the **only** localStorage write allowed in this package
- MSAL is configured with `cacheLocation: 'sessionStorage'` (its own internal cache, not ours)

## Storage Drivers

Both `GoogleDriveDriver` and `OneDriveDriver` implement `CloudStorage`. They are stateless except for `token`. Create a fresh driver instance per query (via `buildDriver` in `useBookmarks`).

- Google: `appDataFolder` scope — file is invisible in Drive UI, deleted when user revokes app access
- OneDrive: `approot` special folder — equivalent isolation

## Sync Interval

`refetchInterval: 30_000` — do not lower. Google Drive API enforces per-user quotas.
