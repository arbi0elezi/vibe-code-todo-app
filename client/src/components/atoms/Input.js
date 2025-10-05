import './Input.css';

const Input = ({
  type = 'text',
  label,
  error,
  helperText,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const inputClasses = [
    'input',
    error && 'input--error',
    fullWidth && 'input--full-width',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
        </label>
      )}
      <input
        type={type}
        className={inputClasses}
        {...props}
      />
      {error && (
        <span className="input-error-message">{error}</span>
      )}
      {helperText && !error && (
        <span className="input-helper-text">{helperText}</span>
      )}
    </div>
  );
};

export default Input;
