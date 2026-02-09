import { DUMMYJSON_ENDPOINTS } from '../config';
import { dummyJsonApi } from '../instance';
import { Product, ProductsParams, ProductsResponse } from './types';

export const productsService = {
  getAllProducts: async (params?: ProductsParams): Promise<ProductsResponse> => {
    const response = await dummyJsonApi.get<ProductsResponse>(DUMMYJSON_ENDPOINTS.PRODUCTS.ALL, { params });
    return response.data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const response = await dummyJsonApi.get<Product>(DUMMYJSON_ENDPOINTS.PRODUCTS.BY_ID.replace(':id', id.toString()));
    return response.data;
  },

  getCategories: async (): Promise<string[]> => {
    const response = await dummyJsonApi.get<string[]>(DUMMYJSON_ENDPOINTS.PRODUCTS.CATEGORIES);
    return response.data;
  },
};
