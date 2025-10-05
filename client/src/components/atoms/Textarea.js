import './Textarea.css';

const Textarea = ({
  label,
  error,
  helperText,
  rows = 4,
  fullWidth = true,
  className = '',
  ...props
}) => {
  const textareaClasses = [
    'textarea',
    error && 'textarea--error',
    fullWidth && 'textarea--full-width',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="textarea-wrapper">
      {label && (
        <label className="textarea-label">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={textareaClasses}
        {...props}
      />
      {error && (
        <span className="textarea-error-message">{error}</span>
      )}
      {helperText && !error && (
        <span className="textarea-helper-text">{helperText}</span>
      )}
    </div>
  );
};

export default Textarea;
