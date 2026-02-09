import { useQuery } from '@tanstack/react-query';

import { adaptProductFromDummyJson, adaptProductsFromDummyJson } from '@/shared/api/dummyjson/adapters/productAdapter';
import { productsService } from '@/shared/api/dummyjson/products/service';
import type { ProductsParams } from '@/shared/api/dummyjson/products/types';

export const PRODUCTS_QUERY_KEY = 'products';

export const useProductsQuery = (params?: ProductsParams) => {
  return useQuery({
    queryKey: [PRODUCTS_QUERY_KEY, params],
    queryFn: async () => {
      const response = await productsService.getAllProducts(params);
      return {
        products: adaptProductsFromDummyJson(response.products),
        total: response.total,
      };
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useProductByIdQuery = (id: number) => {
  return useQuery({
    queryKey: [PRODUCTS_QUERY_KEY, id],
    queryFn: async () => {
      const product = await productsService.getProductById(id);
      return adaptProductFromDummyJson(product);
    },
    enabled: !!id,
  });
};

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => productsService.getCategories(),
    staleTime: 30 * 60 * 1000,
  });
};
