export interface BookmarksFile {
  version: number;
  lastModified: string;
  bookmarks: Bookmark[];
  folders: Folder[];
}

export interface Bookmark {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  tags: string[];
  folderId: string | null;
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
  deletedAt: string | null;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
  deletedAt: string | null;
}

export type CloudProvider = 'google' | 'onedrive';

export interface AuthState {
  provider: CloudProvider | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface CloudStorage {
  read(): Promise<BookmarksFile | null>;
  write(data: BookmarksFile): Promise<void>;
  isAuthenticated(): boolean;
}
