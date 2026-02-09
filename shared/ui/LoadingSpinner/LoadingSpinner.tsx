import classes from './LoadingSpinner.module.scss';

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const LoadingSpinner = ({ fullScreen = false, size = 'medium', className = '' }: LoadingSpinnerProps) => {
  const spinnerClass = `${classes.spinner} ${classes[`spinner_${size}`]} ${className}`;

  return (
    <div className={`${classes.spinner_background} ${fullScreen ? classes.spinner_background_fullscreen : ''}`}>
      <div className={spinnerClass}></div>
    </div>
  );
};

export default LoadingSpinner;
