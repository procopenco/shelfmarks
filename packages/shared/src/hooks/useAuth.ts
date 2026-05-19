import { useAtom } from 'jotai';
import { authAtom } from '../atoms';
import { initGisTokenClient } from '../auth/gis';
import { loginOneDrive, logoutOneDrive } from '../auth/msal';
import type { CloudProvider } from '../types';

export function useAuth() {
  const [auth, setAuth] = useAtom(authAtom);

  async function login(provider: CloudProvider): Promise<void> {
    if (provider === 'google') {
      const clientId = (import.meta as unknown as { env: Record<string, string> }).env.VITE_GOOGLE_CLIENT_ID;
      initGisTokenClient(
        clientId,
        (token) => {
          setAuth({ provider: 'google', token, isAuthenticated: true });
          localStorage.setItem('shelfmarks_provider', 'google');
        },
        (err) => console.error('GIS error', err),
      ).requestToken();
    } else {
      const clientId = (import.meta as unknown as { env: Record<string, string> }).env.VITE_MSAL_CLIENT_ID;
      const token = await loginOneDrive(clientId);
      setAuth({ provider: 'onedrive', token, isAuthenticated: true });
      localStorage.setItem('shelfmarks_provider', 'onedrive');
    }
  }

  async function logout(): Promise<void> {
    if (auth.provider === 'onedrive') {
      const clientId = (import.meta as unknown as { env: Record<string, string> }).env.VITE_MSAL_CLIENT_ID;
      await logoutOneDrive(clientId);
    }
    setAuth({ provider: null, token: null, isAuthenticated: false });
    // Provider preference kept so UI can pre-select on next visit
  }

  return {
    provider: auth.provider,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    login,
    logout,
  };
}
