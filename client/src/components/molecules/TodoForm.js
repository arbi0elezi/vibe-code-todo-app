import { useForm } from '../../hooks/useForm';
import { validateTodoForm } from '../../utils/validators';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../../constants';
import { formatDateForAPI } from '../../utils/dateHelpers';
import Button from '../atoms/Button';
import ErrorMessage from '../atoms/ErrorMessage';
import './TodoForm.css';

const TodoForm = ({ initialValues, onSubmit, onCancel, submitLabel = 'Create Todo' }) => {
  const defaultValues = {
    title: '',
    description: '',
    date: formatDateForAPI(new Date()),
    priority: 'medium',
    status: 'pending',
    ...initialValues
  };

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit
  } = useForm(defaultValues, validateTodoForm);

  const onFormSubmit = async (formValues) => {
    await onSubmit(formValues);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit(onFormSubmit)}>
      <div className="todo-form-group">
        <label htmlFor="title" className="todo-form-label">
          Title <span className="todo-form-required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`todo-form-input ${errors.title ? 'todo-form-input-error' : ''}`}
          placeholder="Enter todo title"
          disabled={isSubmitting}
        />
        {errors.title && <ErrorMessage message={errors.title} />}
      </div>

      <div className="todo-form-group">
        <label htmlFor="description" className="todo-form-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`todo-form-textarea ${errors.description ? 'todo-form-input-error' : ''}`}
          placeholder="Enter todo description (optional)"
          rows={3}
          disabled={isSubmitting}
        />
        {errors.description && <ErrorMessage message={errors.description} />}
      </div>

      <div className="todo-form-row">
        <div className="todo-form-group">
          <label htmlFor="date" className="todo-form-label">
            Date <span className="todo-form-required">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={values.date}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`todo-form-input ${errors.date ? 'todo-form-input-error' : ''}`}
            disabled={isSubmitting}
          />
          {errors.date && <ErrorMessage message={errors.date} />}
        </div>

        <div className="todo-form-group">
          <label htmlFor="priority" className="todo-form-label">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={values.priority}
            onChange={handleChange}
            onBlur={handleBlur}
            className="todo-form-select"
            disabled={isSubmitting}
          >
            {PRIORITY_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="todo-form-group">
          <label htmlFor="status" className="todo-form-label">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={values.status}
            onChange={handleChange}
            onBlur={handleBlur}
            className="todo-form-select"
            disabled={isSubmitting}
          >
            {STATUS_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="todo-form-actions">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default TodoForm;
