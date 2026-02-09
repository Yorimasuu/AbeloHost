import type { ProductsParams } from '@/shared/api/dummyjson/products/types';
import { ErrorHandler } from '@/shared/lib/error/errorHandler';

import { useCategoriesQuery, useProductsQuery } from '../api/productsApi';

export const useProducts = (params?: ProductsParams) => {
  const { data, isLoading, error, refetch } = useProductsQuery(params);

  const { data: categories, isLoading: categoriesLoading } = useCategoriesQuery();

  return {
    products: data?.products || [],
    total: data?.total || 0,
    loading: isLoading,
    categoriesLoading,
    error: error ? ErrorHandler.getErrorMessage(error, 'products') : null,
    categories: categories || [],
    refetch,
  };
};
