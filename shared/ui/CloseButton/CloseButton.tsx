import { CSSProperties, FC } from 'react';

import classes from './CloseButton.module.scss';

interface Props {
  action: () => void;
  size?: 'big' | 'small';
  className?: string;
  style?: CSSProperties;
}

const CloseButton: FC<Props> = ({ action, size = 'big', className, style }) => {
  const containerClass = `
        ${size === 'big' ? classes.buttton_container : classes.buttton_container_small}
        ${className || ''}
    `.trim();

  return (
    <button className={containerClass} onClick={action} aria-label="close" style={style}>
      <svg
        className={classes.icon}
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M26.9996 14.0001L14 27L26.9996 14.0001ZM14.0003 14L27 26.9998L14.0003 14Z"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <path
          d="M26.9996 14.0001L14 27M14.0003 14L27 26.9998"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

export default CloseButton;
