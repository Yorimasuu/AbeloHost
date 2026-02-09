import { create } from 'zustand';

import { User } from '@/shared/api/dummyjson/auth/types';

interface AuthState {
  isAuth: boolean;
  sessionKey: string | null;
  user: User | null;
  setAuthData: (sessionKey: string, userData?: User) => void;
  clearAuth: () => void;
  checkAuth: () => boolean;
  initializeFromCookie: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuth: false,
  sessionKey: null,
  user: null,

  initializeFromCookie: () => {
    if (typeof document === 'undefined') return;

    const cookies = document.cookie.split(';');
    const sessionCookie = cookies.find((cookie) => cookie.trim().startsWith('session_key='));
    const userCookie = cookies.find((cookie) => cookie.trim().startsWith('user='));

    if (sessionCookie && userCookie) {
      const sessionKey = sessionCookie.split('=')[1].trim();
      try {
        const userJson = decodeURIComponent(userCookie.split('=')[1].trim());
        const user = JSON.parse(userJson) as User;

        set({
          isAuth: true,
          sessionKey,
          user,
        });
      } catch (error) {
        console.error('Error parsing user cookie:', error);
      }
    }
  },

  setAuthData: (sessionKey: string, userData?: User) => {
    set({
      isAuth: true,
      sessionKey,
      user: userData || null,
    });

    document.cookie = `session_key=${sessionKey}; path=/; secure; samesite=strict`;
  },

  clearAuth: () => {
    set({
      isAuth: false,
      sessionKey: null,
      user: null,
    });

    const authCookies = ['session_key', 'sessionid', 'refresh_token', 'csrftoken', 'auth_token'];
    authCookies.forEach((cookieName) => {
      document.cookie = `${cookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });
    localStorage.clear();
    sessionStorage.clear();
  },

  checkAuth: () => {
    const state = get();
    return state.isAuth && !!state.sessionKey;
  },
}));

if (typeof document !== 'undefined') {
  useAuthStore.getState().initializeFromCookie();
}
