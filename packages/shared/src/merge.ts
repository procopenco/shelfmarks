import type { BookmarksFile, Bookmark, Folder } from './types';

const TOMBSTONE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

type Tombstonable = { id: string; updatedAt: string; deleted: boolean; deletedAt: string | null };

function mergeItems<T extends Tombstonable>(local: T[], remote: T[]): T[] {
  const map = new Map<string, T>();

  // Remote seeded first; local overwrites (local is assumed newer)
  for (const item of [...remote, ...local]) {
    const existing = map.get(item.id);
    if (!existing) {
      map.set(item.id, item);
      continue;
    }
    if (item.deleted && item.deletedAt && item.deletedAt > existing.updatedAt) {
      // Tombstone wins if deletion is more recent than the other side's last edit
      map.set(item.id, item);
    } else if (!item.deleted && item.updatedAt > existing.updatedAt) {
      // Last-write-wins for non-deleted items
      map.set(item.id, item);
    }
  }

  const now = Date.now();
  return Array.from(map.values()).filter((item) => {
    if (!item.deleted) return true;
    if (!item.deletedAt) return false;
    return now - new Date(item.deletedAt).getTime() < TOMBSTONE_TTL_MS;
  });
}

export function mergeFn(local: BookmarksFile, remote: BookmarksFile): BookmarksFile {
  return {
    version: Math.max(local.version, remote.version),
    lastModified: new Date().toISOString(),
    bookmarks: mergeItems<Bookmark>(local.bookmarks, remote.bookmarks),
    folders: mergeItems<Folder>(local.folders, remote.folders),
  };
}

export function activeBookmarks(file: BookmarksFile): Bookmark[] {
  return file.bookmarks.filter((b) => !b.deleted);
}

export function activeFolders(file: BookmarksFile): Folder[] {
  return file.folders.filter((f) => !f.deleted);
}

export function emptyBookmarksFile(): BookmarksFile {
  return {
    version: 1,
    lastModified: new Date().toISOString(),
    bookmarks: [],
    folders: [],
  };
}
