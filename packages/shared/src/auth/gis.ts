export const GOOGLE_DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

export interface GisTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
  error?: string;
}

export interface GisTokenClient {
  requestToken: () => void;
}

export function initGisTokenClient(
  clientId: string,
  onToken: (token: string) => void,
  onError: (err: GisTokenResponse) => void,
): GisTokenClient {
  // google.accounts.oauth2 is loaded via <script src="https://accounts.google.com/gsi/client"> in index.html
  const google = (window as unknown as { google: { accounts: { oauth2: { initTokenClient: (config: unknown) => { requestAccessToken: () => void } } } } }).google;
  const client = google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: GOOGLE_DRIVE_SCOPE,
    callback: (response: GisTokenResponse) => {
      if (response.error) {
        onError(response);
        return;
      }
      onToken(response.access_token);
    },
  });
  return { requestToken: () => client.requestAccessToken() };
}
