import axios from 'axios';

import { DUMMYJSON_BASE_URL } from './config';

export const dummyJsonApi = axios.create({
  baseURL: DUMMYJSON_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getTokenFromCookie = (): string | null => {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie.split(';');
  const tokenCookie = cookies.find((cookie) => cookie.trim().startsWith('access_token='));

  if (tokenCookie) {
    return tokenCookie.split('=')[1].trim();
  }

  return null;
};

dummyJsonApi.interceptors.request.use((config) => {
  const token = getTokenFromCookie();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
