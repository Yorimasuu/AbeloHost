import { FC } from 'react';

import { AddToCartButtonProps } from '../model/types';
import classes from './AddToCartButton.module.scss';

const AddToCartButton: FC<AddToCartButtonProps> = ({
  product_id,
  loading = false,
  onClick,
  disabled = false,
  requiresLogin = false,
  ...rest
}) => {
  const buttonClasses = [classes.add_to_cart, loading && classes.loading].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled || loading}
      data-product-id={product_id}
      {...rest}
    >
      {requiresLogin ? 'Login' : 'Add to Cart'}
    </button>
  );
};

export default AddToCartButton;
