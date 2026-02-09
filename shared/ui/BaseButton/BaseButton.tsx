import { ButtonHTMLAttributes, FC } from 'react';

import { BaseButtonSize, BaseButtonVariants } from '@/shared/constants/buttons';

import classes from './BaseButton.module.scss';

interface BaseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BaseButtonVariants;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  size?: BaseButtonSize;
}

const BaseButton: FC<BaseButtonProps> = ({
  className = '',
  disabled = false,
  variant = BaseButtonVariants.Grey,
  size = BaseButtonSize.Standart,
  children,
  onClick,
  ...rest
}) => {
  return (
    <button
      className={`${children ? classes[variant] : classes[`circle_${variant}`]} ${className} ${classes[size]}`}
      disabled={disabled}
      {...rest}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default BaseButton;
