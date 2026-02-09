export const DUMMYJSON_BASE_URL = 'https://dummyjson.com';
export const DUMMYJSON_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  PRODUCTS: {
    ALL: '/products',
    BY_ID: '/products/:id',
    CATEGORIES: '/products/categories',
  },
  USERS: {
    ALL: '/users',
    BY_ID: '/users/:id',
  },
};
