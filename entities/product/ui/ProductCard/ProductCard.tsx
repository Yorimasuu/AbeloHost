'use client';

import { useAddToCart } from '@/features/cart/add-to-cart/model/useAddToCart';
import AddToCartButton from '@/features/cart/add-to-cart/ui/AddToCartButton';

import { FC } from 'react';

import Image from 'next/image';

import { ProductType } from '@/shared/api/dummyjson/products/types';
import {
  getCategoryBgColor,
  getCategoryColor,
  getCategoryNameRu,
  getCategoryTextColor,
} from '@/shared/lib/category-utils';

import classes from './ProductCard.module.scss';

const ProductCard: FC<ProductType> = (product) => {
  const { handleAddToCart, requiresLogin } = useAddToCart();
  const handleClick = handleAddToCart(product.product_id);

  return (
    <div className={classes.product_card}>
      <Image src={product.image} alt={product.title} width={300} height={200} className={classes.product_image} />
      <div className={classes.product_info}>
        {product.category && (
          <p
            className={classes.product_category}
            style={{
              color: getCategoryTextColor(product.category),
              backgroundColor: getCategoryBgColor(product.category),
              borderColor: getCategoryColor(product.category),
            }}
          >
            {getCategoryNameRu(product.category)}
          </p>
        )}
        <h3 className={classes.product_title}>{product.title}</h3>
        <p className={classes.product_price}>from {product.price} $</p>
      </div>
      <AddToCartButton product_id={product.product_id} onClick={handleClick} requiresLogin={requiresLogin} />
    </div>
  );
};

export default ProductCard;
