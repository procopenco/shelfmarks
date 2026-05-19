import type { BookmarksFile, CloudStorage } from '../types';

const GRAPH_API = 'https://graph.microsoft.com/v1.0';
const FILE_URL = `${GRAPH_API}/me/drive/special/approot:/bookmarks.json`;

export class OneDriveDriver implements CloudStorage {
  private token: string | null = null;

  setToken(token: string): void {
    this.token = token;
  }

  isAuthenticated(): boolean {
    return this.token !== null;
  }

  private authHeaders(): Record<string, string> {
    return { Authorization: `Bearer ${this.token}` };
  }

  async read(): Promise<BookmarksFile | null> {
    const res = await fetch(`${FILE_URL}:/content`, {
      headers: this.authHeaders(),
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`OneDrive read failed: ${res.status}`);
    return res.json() as Promise<BookmarksFile>;
  }

  async write(data: BookmarksFile): Promise<void> {
    const res = await fetch(`${FILE_URL}:/content`, {
      method: 'PUT',
      headers: { ...this.authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`OneDrive write failed: ${res.status}`);
  }
}
