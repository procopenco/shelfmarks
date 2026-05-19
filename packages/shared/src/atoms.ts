import { atom } from 'jotai';
import type { AuthState, CloudProvider } from './types';

export const authAtom = atom<AuthState>({
  provider: null,
  token: null,
  isAuthenticated: false,
});

export const isAuthenticatedAtom = atom((get) => get(authAtom).isAuthenticated);

export const providerPreferenceAtom = atom<CloudProvider | null>(
  () => localStorage.getItem('shelfmarks_provider') as CloudProvider | null,
);
