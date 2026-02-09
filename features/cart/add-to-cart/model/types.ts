import { ProductType } from '@/shared/api/dummyjson/products/types';
import { BaseButtonProps } from '@/shared/types/ui';

export interface AddToCartButtonProps extends BaseButtonProps {
  product_id: ProductType['product_id'];
  inCart?: boolean;
  loading?: boolean;
  requiresLogin?: boolean;
}

export type AddToCartButtonVariant = 'default' | 'icon' | 'text' | 'badge';
