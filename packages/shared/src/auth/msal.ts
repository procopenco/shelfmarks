import { PublicClientApplication, type AuthenticationResult, type Configuration } from '@azure/msal-browser';

export const ONEDRIVE_SCOPES = ['Files.ReadWrite.AppFolder', 'offline_access'];

let msalInstance: PublicClientApplication | null = null;

export async function getMsalInstance(clientId: string): Promise<PublicClientApplication> {
  if (msalInstance) return msalInstance;

  const config: Configuration = {
    auth: {
      clientId,
      redirectUri: window.location.origin + window.location.pathname,
    },
    cache: {
      // sessionStorage is cleared on tab close — tokens never persist beyond the session
      cacheLocation: 'sessionStorage',
      storeAuthStateInCookie: false,
    },
  };

  msalInstance = new PublicClientApplication(config);
  await msalInstance.initialize();
  return msalInstance;
}

export async function loginOneDrive(clientId: string): Promise<string> {
  const msal = await getMsalInstance(clientId);
  const result: AuthenticationResult = await msal.loginPopup({ scopes: ONEDRIVE_SCOPES });
  return result.accessToken;
}

export async function logoutOneDrive(clientId: string): Promise<void> {
  const msal = await getMsalInstance(clientId);
  const accounts = msal.getAllAccounts();
  if (accounts.length > 0) {
    await msal.logoutPopup({ account: accounts[0] });
  }
  msalInstance = null;
}
