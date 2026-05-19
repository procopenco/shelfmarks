import { useAtom } from 'jotai';
import { authAtom } from '@shelfmarks/shared';
import { loginOneDrive, logoutOneDrive } from '@shelfmarks/shared';
import type { CloudProvider } from '@shelfmarks/shared';

export function useExtensionAuth() {
  const [auth, setAuth] = useAtom(authAtom);

  function loginGoogle(): void {
    chrome.identity.getAuthToken({ interactive: true }, (token) => {
      if (chrome.runtime.lastError || !token) {
        console.error('chrome.identity error:', chrome.runtime.lastError?.message);
        return;
      }
      setAuth({ provider: 'google', token, isAuthenticated: true });
      localStorage.setItem('shelfmarks_provider', 'google');
    });
  }

  async function loginMicrosoft(): Promise<void> {
    const clientId = import.meta.env.VITE_MSAL_CLIENT_ID as string;
    const token = await loginOneDrive(clientId);
    setAuth({ provider: 'onedrive', token, isAuthenticated: true });
    localStorage.setItem('shelfmarks_provider', 'onedrive');
  }

  async function login(provider: CloudProvider): Promise<void> {
    if (provider === 'google') {
      loginGoogle();
    } else {
      await loginMicrosoft();
    }
  }

  async function logout(): Promise<void> {
    if (auth.provider === 'google' && auth.token) {
      // Remove from Chrome's token cache
      chrome.identity.removeCachedAuthToken({ token: auth.token }, () => {});
    } else if (auth.provider === 'onedrive') {
      const clientId = import.meta.env.VITE_MSAL_CLIENT_ID as string;
      await logoutOneDrive(clientId);
    }
    setAuth({ provider: null, token: null, isAuthenticated: false });
  }

  return {
    provider: auth.provider,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    login,
    logout,
  };
}
