import { useAtom } from 'jotai';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { v4 as uuidv4 } from 'uuid';
import { authAtom } from '../atoms';
import { mergeFn, activeBookmarks, emptyBookmarksFile } from '../merge';
import { GoogleDriveDriver } from '../storage/google-drive';
import { OneDriveDriver } from '../storage/onedrive';
import type { BookmarksFile, Bookmark, CloudStorage } from '../types';

export const BOOKMARKS_QUERY_KEY = ['bookmarks'] as const;

function buildDriver(provider: string | null, token: string | null): CloudStorage | null {
  if (!provider || !token) return null;
  if (provider === 'google') {
    const d = new GoogleDriveDriver();
    d.setToken(token);
    return d;
  }
  const d = new OneDriveDriver();
  d.setToken(token);
  return d;
}

export function useBookmarks() {
  const [auth] = useAtom(authAtom);
  const qc = useQueryClient();
  const driver = buildDriver(auth.provider, auth.token);

  const query = useQuery({
    queryKey: BOOKMARKS_QUERY_KEY,
    queryFn: async (): Promise<BookmarksFile> => {
      if (!driver) throw new Error('Not authenticated');
      const remote = await driver.read();
      if (!remote) return emptyBookmarksFile();
      const cached = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY);
      return cached ? mergeFn(cached, remote) : remote;
    },
    enabled: !!driver,
    refetchInterval: 30_000,
    staleTime: 25_000,
  });

  const addBookmark = useMutation({
    mutationFn: async (
      input: Pick<Bookmark, 'url' | 'title' | 'tags' | 'folderId'> & { favicon?: string },
    ) => {
      if (!driver) throw new Error('Not authenticated');
      const current = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY) ?? emptyBookmarksFile();
      const now = new Date().toISOString();
      const newBookmark: Bookmark = {
        id: uuidv4(),
        ...input,
        createdAt: now,
        updatedAt: now,
        deleted: false,
        deletedAt: null,
      };
      const updated: BookmarksFile = {
        ...current,
        lastModified: now,
        bookmarks: [...current.bookmarks, newBookmark],
      };
      await driver.write(updated);
      return updated;
    },
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: BOOKMARKS_QUERY_KEY });
      const snapshot = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY);
      qc.setQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY, (old) => {
        const base = old ?? emptyBookmarksFile();
        const now = new Date().toISOString();
        const optimistic: Bookmark = {
          id: `optimistic-${Date.now()}`,
          ...input,
          favicon: input.favicon,
          createdAt: now,
          updatedAt: now,
          deleted: false,
          deletedAt: null,
        };
        return { ...base, bookmarks: [...base.bookmarks, optimistic] };
      });
      return { snapshot };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.snapshot) qc.setQueryData(BOOKMARKS_QUERY_KEY, ctx.snapshot);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: BOOKMARKS_QUERY_KEY }),
  });

  const updateBookmark = useMutation({
    mutationFn: async (input: Partial<Bookmark> & { id: string }) => {
      if (!driver) throw new Error('Not authenticated');
      const current = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY) ?? emptyBookmarksFile();
      const now = new Date().toISOString();
      const updated: BookmarksFile = {
        ...current,
        lastModified: now,
        bookmarks: current.bookmarks.map((b) =>
          b.id === input.id ? { ...b, ...input, updatedAt: now } : b,
        ),
      };
      await driver.write(updated);
      return updated;
    },
    onSettled: () => qc.invalidateQueries({ queryKey: BOOKMARKS_QUERY_KEY }),
  });

  const deleteBookmark = useMutation({
    mutationFn: async (id: string) => {
      if (!driver) throw new Error('Not authenticated');
      const current = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY) ?? emptyBookmarksFile();
      const now = new Date().toISOString();
      const updated: BookmarksFile = {
        ...current,
        lastModified: now,
        bookmarks: current.bookmarks.map((b) =>
          b.id === id ? { ...b, deleted: true, deletedAt: now, updatedAt: now } : b,
        ),
      };
      await driver.write(updated);
      return updated;
    },
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: BOOKMARKS_QUERY_KEY });
      const snapshot = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY);
      qc.setQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY, (old) => {
        if (!old) return old;
        const now = new Date().toISOString();
        return {
          ...old,
          bookmarks: old.bookmarks.map((b) =>
            b.id === id ? { ...b, deleted: true, deletedAt: now, updatedAt: now } : b,
          ),
        };
      });
      return { snapshot };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.snapshot) qc.setQueryData(BOOKMARKS_QUERY_KEY, ctx.snapshot);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: BOOKMARKS_QUERY_KEY }),
  });

  const deleteManyBookmarks = useMutation({
    mutationFn: async (ids: string[]) => {
      if (!driver) throw new Error('Not authenticated');
      const current = qc.getQueryData<BookmarksFile>(BOOKMARKS_QUERY_KEY) ?? emptyBookmarksFile();
      const now = new Date().toISOString();
      const idSet = new Set(ids);
      const updated: BookmarksFile = {
        ...current,
        lastModified: now,
        bookmarks: current.bookmarks.map((b) =>
          idSet.has(b.id) ? { ...b, deleted: true, deletedAt: now, updatedAt: now } : b,
        ),
      };
      await driver.write(updated);
      return updated;
    },
    onSettled: () => qc.invalidateQueries({ queryKey: BOOKMARKS_QUERY_KEY }),
  });

  return {
    data: query.data,
    bookmarks: query.data ? activeBookmarks(query.data) : [],
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    deleteManyBookmarks,
  };
}
