import './Select.css';

const Select = ({
  label,
  options = [],
  error,
  helperText,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const selectClasses = [
    'select',
    error && 'select--error',
    fullWidth && 'select--full-width',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="select-wrapper">
      {label && (
        <label className="select-label">
          {label}
        </label>
      )}
      <select
        className={selectClasses}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <span className="select-error-message">{error}</span>
      )}
      {helperText && !error && (
        <span className="select-helper-text">{helperText}</span>
      )}
    </div>
  );
};

export default Select;
