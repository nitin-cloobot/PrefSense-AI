/**
 * Loading spinner component
 */
import '@styles/components/LoadingSpinner.css';

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'light';
  className?: string;
}

const LoadingSpinner = ({
  size = 'medium',
  color = 'primary',
  className = ''
}: LoadingSpinnerProps) => {
  const spinnerClasses = [
    'spinner',
    `spinner-${size}`,
    `spinner-${color}`,
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className={spinnerClasses}>
      <div className="spinner-ring"></div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
