import { useCallback } from 'react';

import { useRouter } from 'next/navigation';

import { paths } from '@/config/paths';

import { useAuthStore } from '@/store/auth';

import { authService } from '@/shared/api/dummyjson/auth/service';
import type { LoginCredentials, User } from '@/shared/api/dummyjson/auth/types';
import { ErrorHandler } from '@/shared/lib/error/errorHandler';
import { NotificationService } from '@/shared/lib/notification/notificationService';

export const useAuth = () => {
  const router = useRouter();
  const { setAuthData, clearAuth } = useAuthStore();

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        const response = await authService.login(credentials);
        const user: User = {
          id: response.id,
          username: response.username,
          email: response.email,
          firstName: response.firstName,
          lastName: response.lastName,
          gender: response.gender,
          image: response.image || '',
        };
        setAuthData(response.accessToken, user);
        NotificationService.showSuccess('Login successful!');
        router.push(paths.Home);
        return { success: true, data: response };
      } catch (error) {
        const errorMessage = ErrorHandler.getErrorMessage(error, 'auth');
        NotificationService.showError(errorMessage);
        return {
          success: false,
          error: errorMessage,
        };
      }
    },
    [setAuthData, router]
  );

  const logout = useCallback(() => {
    authService.logout();
    clearAuth();
    NotificationService.showSuccess('You have been logged out.');
    router.push(paths.Authorization);
  }, [clearAuth, router]);

  const checkAuth = useCallback(async () => {
    try {
      if (!authService.isAuthenticated()) {
        return false;
      }
      await authService.getMe();
      return true;
    } catch (error) {
      const errorMessage = ErrorHandler.getErrorMessage(error, 'auth');
      NotificationService.showWarning(errorMessage);

      logout();
      return false;
    }
  }, [logout]);

  return {
    login,
    logout,
    checkAuth,
    isAuthenticated: authService.isAuthenticated(),
  };
};
