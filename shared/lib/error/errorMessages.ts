export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
  SERVICE_UNAVAILABLE: 'Service is temporarily unavailable.',

  HTTP: {
    400: 'Invalid request. Please check your input and try again.',
    401: 'Unauthorized. Please login again.',
    403: 'Access denied. You do not have permission.',
    404: 'Requested resource not found.',
    429: 'Too many requests. Please wait a moment.',
    500: 'Server error. Please try again later.',
    502: 'Bad gateway. Please try again later.',
    503: 'Service is temporarily unavailable.',
    504: 'Gateway timeout. Please try again.',
  },

  PRODUCTS: {
    NOT_FOUND: 'Products not found.',
    FETCH_FAILED: 'Failed to load products.',
    SINGLE_NOT_FOUND: (id: number) => `Product with ID ${id} not found.`,
  },

  AUTH: {
    INVALID_CREDENTIALS: 'Invalid username or password.',
    SESSION_EXPIRED: 'Your session has expired. Please login again.',
    UNAUTHORIZED: 'You need to be logged in to perform this action.',
  },
};
