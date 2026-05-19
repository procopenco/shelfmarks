import type { BookmarksFile, CloudStorage } from '../types';

const APP_DATA_FOLDER = 'appDataFolder';
const FILE_NAME = 'bookmarks.json';
const DRIVE_API = 'https://www.googleapis.com/drive/v3';
const UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3';

export class GoogleDriveDriver implements CloudStorage {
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

  private async findFileId(): Promise<string | null> {
    const query = encodeURIComponent(`name='${FILE_NAME}'`);
    const res = await fetch(
      `${DRIVE_API}/files?spaces=${APP_DATA_FOLDER}&q=${query}&fields=files(id)`,
      { headers: this.authHeaders() },
    );
    if (!res.ok) throw new Error(`Drive list failed: ${res.status}`);
    const data = (await res.json()) as { files: { id: string }[] };
    return data.files?.[0]?.id ?? null;
  }

  async read(): Promise<BookmarksFile | null> {
    const fileId = await this.findFileId();
    if (!fileId) return null;
    const res = await fetch(`${DRIVE_API}/files/${fileId}?alt=media`, {
      headers: this.authHeaders(),
    });
    if (!res.ok) return null;
    return res.json() as Promise<BookmarksFile>;
  }

  async write(data: BookmarksFile): Promise<void> {
    const body = JSON.stringify(data);
    const fileId = await this.findFileId();

    if (fileId) {
      const res = await fetch(`${UPLOAD_API}/files/${fileId}?uploadType=media`, {
        method: 'PATCH',
        headers: { ...this.authHeaders(), 'Content-Type': 'application/json' },
        body,
      });
      if (!res.ok) throw new Error(`Drive update failed: ${res.status}`);
    } else {
      // Two-step multipart create in appDataFolder
      const metadata = JSON.stringify({ name: FILE_NAME, parents: [APP_DATA_FOLDER] });
      const boundary = 'shelfmarks_multipart_boundary';
      const multipart = [
        `--${boundary}`,
        'Content-Type: application/json; charset=UTF-8',
        '',
        metadata,
        `--${boundary}`,
        'Content-Type: application/json',
        '',
        body,
        `--${boundary}--`,
      ].join('\r\n');

      const res = await fetch(`${UPLOAD_API}/files?uploadType=multipart`, {
        method: 'POST',
        headers: {
          ...this.authHeaders(),
          'Content-Type': `multipart/related; boundary=${boundary}`,
        },
        body: multipart,
      });
      if (!res.ok) throw new Error(`Drive create failed: ${res.status}`);
    }
  }
}
