'use client';

import { useRouter } from 'next/navigation';

import { paths } from '@/config/paths';

import { useAuthStore } from '@/store/auth';

import { ProductId } from '@/shared/api/dummyjson/products/types';

export function useAddToCart() {
  const router = useRouter();
  const { isAuth } = useAuthStore();

  const handleAddToCart = (
    product_id: ProductId,
    options?: {
      onSuccess?: () => void;
      onError?: (error: Error | unknown) => void;
      onLoginRequired?: () => void;
      redirectPath?: string;
    }
  ) => {
    return async (e?: React.MouseEvent) => {
      e?.preventDefault();

      if (!isAuth) {
        const returnUrl = `${window.location.pathname}?product_id=${product_id}`;
        const loginUrl = `${options?.redirectPath || paths.Authorization}?redirect=${encodeURIComponent(returnUrl)}`;

        if (options?.onLoginRequired) {
          options.onLoginRequired();
        } else {
          router.push(loginUrl);
        }
        return;
      }

      try {
        console.log('Adding to cart:', product_id);

        if (options?.onSuccess) {
          options.onSuccess();
        }
      } catch (error) {
        if (options?.onError) {
          options.onError(error);
        }
      }
    };
  };

  return {
    handleAddToCart,
    isAuth,
    requiresLogin: !isAuth,
  };
}
