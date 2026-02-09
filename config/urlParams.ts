import { ProductType } from '@/shared/api/dummyjson/products/types';

export type UrlParamsType = Pick<ProductType, 'product_id'> & {
  token: string;
  third_person: string;
  redirect: string;
  error: string;
};

export const urlParams: UrlParamsType = {
  product_id: 'product_id',
  token: 'token',
  third_person: '3p',
  redirect: 'redirect',
  error: 'error',
};
