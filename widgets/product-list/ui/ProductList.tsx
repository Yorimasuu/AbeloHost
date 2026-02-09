import { FC } from 'react';

import ProductCard from '@/entities/product/ui/ProductCard/ProductCard';

import { ProductListProps } from '../model/types';
import classes from './ProductList.module.scss';

const ProductList: FC<ProductListProps> = ({ products, title }) => {
  return (
    <div className={classes.product_list}>
      {title && <h2 className={classes.title}>{title}</h2>}
      {products && (
        <div className={classes.grid}>
          {products.map((product) => (
            <ProductCard key={product.product_id} {...product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
