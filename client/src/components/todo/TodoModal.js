import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import RichTextEditor from './RichTextEditor';
import './TodoModal.css';

const TodoModal = ({ initialData, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    datetime: '',
    priority: 'medium',
    status: 'pending'
  });

  useEffect(() => {
    if (initialData) {
      // Format datetime for input field (datetime-local requires this format)
      let datetimeValue = '';
      if (initialData.datetime) {
        // If datetime is provided, format it properly
        const date = new Date(initialData.datetime);
        datetimeValue = format(date, "yyyy-MM-dd'T'HH:mm");
      } else {
        // Default to current time
        datetimeValue = format(new Date(), "yyyy-MM-dd'T'HH:mm");
      }

      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        datetime: datetimeValue,
        priority: initialData.priority || 'medium',
        status: initialData.status || 'pending'
      });
    }
  }, [initialData]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    if (!formData.datetime) {
      alert('Date and time are required');
      return;
    }

    onSave(formData);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">Create New Todo</h2>
          <button
            className="modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="modal-title" className="form-label">
              Title <span className="form-label__required">*</span>
            </label>
            <input
              id="modal-title"
              type="text"
              className="form-input"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter todo title"
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-description" className="form-label">Description</label>
            <RichTextEditor
              content={formData.description}
              onChange={(content) => handleChange('description', content)}
              placeholder="Enter todo description..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-datetime" className="form-label">
              Date & Time <span className="form-label__required">*</span>
            </label>
            <input
              id="modal-datetime"
              type="datetime-local"
              className="form-input"
              value={formData.datetime}
              onChange={(e) => handleChange('datetime', e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="modal-priority" className="form-label">Priority</label>
              <select
                id="modal-priority"
                className="form-select"
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="modal-status" className="form-label">Status</label>
              <select
                id="modal-status"
                className="form-select"
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="modal__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
            >
              Create Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoModal;
