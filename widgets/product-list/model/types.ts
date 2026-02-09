import { ProductType } from '@/shared/api/dummyjson/products/types';

export type ProductListProps = {
  products: ProductType[];
  title?: string;
};
