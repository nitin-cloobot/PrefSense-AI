/**
 * Input component following Material Design 3
 */
import { InputHTMLAttributes, forwardRef } from 'react';
import '@styles/components/Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  fullWidth = false,
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const inputClasses = [
    'input',
    error ? 'input-error' : '',
    fullWidth ? 'input-full-width' : '',
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className={`input-container ${fullWidth ? 'input-container-full-width' : ''}`}>
      {label && <label htmlFor={inputId} className="input-label">{label}</label>}
      <input
        id={inputId}
        className={inputClasses}
        ref={ref}
        {...props}
      />
      {error && <div className="input-error-message">{error}</div>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
