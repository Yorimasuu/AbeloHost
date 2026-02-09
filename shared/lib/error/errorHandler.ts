import { AxiosError } from 'axios';

import { ERROR_MESSAGES } from './errorMessages';

export class ErrorHandler {
  static getErrorMessage(error: unknown, context?: string): string {
    if (typeof error === 'string') {
      return error;
    }

    if (error instanceof Error) {
      if (this.isAxiosError(error)) {
        return this.handleAxiosError(error, context);
      }

      return error.message || ERROR_MESSAGES.UNKNOWN_ERROR;
    }

    return ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  private static handleAxiosError(error: AxiosError, context?: string): string {
    const { response, request, message } = error;

    if (response) {
      const status = response.status;
      const httpError = ERROR_MESSAGES.HTTP[status as keyof typeof ERROR_MESSAGES.HTTP];

      if (httpError) {
        return httpError;
      }

      if (context === 'products' && status === 404) {
        return ERROR_MESSAGES.PRODUCTS.NOT_FOUND;
      }

      if (context === 'auth' && status === 401) {
        return ERROR_MESSAGES.AUTH.INVALID_CREDENTIALS;
      }

      return `Error ${status}: ${message}`;
    }

    if (request) {
      return ERROR_MESSAGES.NETWORK_ERROR;
    }

    return message || ERROR_MESSAGES.UNKNOWN_ERROR;
  }

  private static isAxiosError(error: unknown): error is AxiosError {
    if (!(error instanceof Error)) return false;
    return 'isAxiosError' in error && error.isAxiosError === true;
  }

  static getHttpStatus(error: unknown): number | null {
    if (this.isAxiosError(error)) {
      return error.response?.status || null;
    }
    return null;
  }

  static isNetworkError(error: unknown): boolean {
    if (this.isAxiosError(error)) {
      return !error.response && !!error.request;
    }
    return false;
  }

  static isClientError(error: unknown): boolean {
    const status = this.getHttpStatus(error);
    return status ? status >= 400 && status < 500 : false;
  }

  static isServerError(error: unknown): boolean {
    const status = this.getHttpStatus(error);
    return status ? status >= 500 : false;
  }
}
