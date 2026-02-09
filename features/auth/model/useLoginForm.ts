import { useForm } from 'react-hook-form';

import type { LoginCredentials } from '@/shared/api/dummyjson/auth/types';

import { useAuth } from '../api/useAuth';

export const useLoginForm = () => {
  const { login } = useAuth();

  const methods = useForm<LoginCredentials>({
    mode: 'onSubmit',
    defaultValues: {
      username: '',
      password: '',
      expiresInMins: 60,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    setError,
    clearErrors,
  } = methods;

  const onSubmit = async (data: LoginCredentials) => {
    try {
      clearErrors();
      await login(data);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.';
      setError('root.serverError', {
        type: 'server',
        message: errorMessage,
      });
    }
  };

  return {
    methods,
    onSubmit: handleSubmit(onSubmit),
    isSubmitting,
    errors,
  };
};
