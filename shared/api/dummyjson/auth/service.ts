import { DUMMYJSON_ENDPOINTS } from '../config';
import { dummyJsonApi } from '../instance';
import type { AuthResponse, LoginCredentials, User } from './types';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const requestData = {
      username: credentials.username,
      password: credentials.password,
      expiresInMins: Number(credentials.expiresInMins) || 60,
    };

    console.log('Sending login request:', requestData);

    const response = await dummyJsonApi.post<AuthResponse>(DUMMYJSON_ENDPOINTS.AUTH.LOGIN, requestData);

    const data = response.data;

    if (typeof document !== 'undefined') {
      document.cookie = `access_token=${data.accessToken}; path=/; secure; samesite=strict`;
      document.cookie = `refresh_token=${data.refreshToken}; path=/; secure; samesite=strict`;
      document.cookie = `user=${encodeURIComponent(JSON.stringify(data))}; path=/; secure; samesite=strict`;
    }

    return data;
  },

  getMe: async (): Promise<User> => {
    const response = await dummyJsonApi.get<User>(DUMMYJSON_ENDPOINTS.AUTH.ME);
    return response.data;
  },

  logout: (): void => {
    if (typeof document !== 'undefined') {
      const authCookies = ['access_token', 'refresh_token', 'user', 'session_key'];
      authCookies.forEach((cookieName) => {
        document.cookie = `${cookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
      });
    }
  },

  isAuthenticated: (): boolean => {
    if (typeof document === 'undefined') return false;

    const cookies = document.cookie.split(';');
    return cookies.some((cookie) => cookie.trim().startsWith('access_token='));
  },
};
