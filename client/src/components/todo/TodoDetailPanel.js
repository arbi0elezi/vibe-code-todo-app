import { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { PRIORITY_LABELS, STATUS_LABELS, PRIORITY_COLORS, STATUS_COLORS } from '../../constants';
import RichTextEditor from './RichTextEditor';
import './TodoDetailPanel.css';

const TodoDetailPanel = ({ todo, onSave, onDelete, onClose }) => {
  const [isEditing, setIsEditing] = useState(todo?.editMode || false);
  const [formData, setFormData] = useState({
    title: todo?.title || '',
    description: todo?.description || '',
    datetime: todo?.datetime || todo?.date || '',
    priority: todo?.priority || 'medium',
    status: todo?.status || 'pending'
  });

  useEffect(() => {
    if (todo?.editMode) {
      setIsEditing(true);
    }
  }, [todo?.editMode]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      title: todo?.title || '',
      description: todo?.description || '',
      datetime: todo?.datetime || todo?.date || '',
      priority: todo?.priority || 'medium',
      status: todo?.status || 'pending'
    });
  };

  const handleSave = async () => {
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    await onSave({
      ...todo,
      ...formData
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
      onClose();
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatDateTime = (dateTimeStr) => {
    try {
      const date = parseISO(dateTimeStr);
      return format(date, 'MMM dd, yyyy - h:mm a');
    } catch {
      return dateTimeStr;
    }
  };

  if (!todo) return null;

  return (
    <aside className="todo-detail-panel">
      <div className="todo-detail-panel__header">
        <h2 className="todo-detail-panel__title">
          {isEditing ? 'Edit Todo' : 'Todo Details'}
        </h2>
        <button
          className="todo-detail-panel__close"
          onClick={onClose}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>

      <div className="todo-detail-panel__content">
        {isEditing ? (
          /* Edit Mode */
          <div className="todo-detail-panel__form">
            <div className="form-group">
              <label htmlFor="todo-title" className="form-label">Title</label>
              <input
                id="todo-title"
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Enter todo title"
              />
            </div>

            <div className="form-group">
              <label htmlFor="todo-description" className="form-label">Description</label>
              <RichTextEditor
                content={formData.description}
                onChange={(content) => handleChange('description', content)}
                placeholder="Enter todo description..."
              />
            </div>

            <div className="form-group">
              <label htmlFor="todo-datetime" className="form-label">Date & Time</label>
              <input
                id="todo-datetime"
                type="datetime-local"
                className="form-input"
                value={formData.datetime}
                onChange={(e) => handleChange('datetime', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="todo-priority" className="form-label">Priority</label>
              <select
                id="todo-priority"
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
              <label htmlFor="todo-status" className="form-label">Status</label>
              <select
                id="todo-status"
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
        ) : (
          /* View Mode */
          <div className="todo-detail-panel__view">
            <div className="todo-detail-section">
              <h3 className="todo-detail-section__title">{todo.title}</h3>
            </div>

            {todo.description && (
              <div className="todo-detail-section">
                <label className="todo-detail-label">Description</label>
                <div
                  className="todo-detail-content"
                  dangerouslySetInnerHTML={{ __html: todo.description }}
                />
              </div>
            )}

            <div className="todo-detail-section">
              <label className="todo-detail-label">Date & Time</label>
              <div className="todo-detail-content">
                {formatDateTime(todo.datetime || todo.date)}
              </div>
            </div>

            <div className="todo-detail-section">
              <label className="todo-detail-label">Priority</label>
              <div className="todo-detail-content">
                <span
                  className="priority-badge"
                  style={{ backgroundColor: PRIORITY_COLORS[todo.priority] }}
                >
                  {PRIORITY_LABELS[todo.priority]}
                </span>
              </div>
            </div>

            <div className="todo-detail-section">
              <label className="todo-detail-label">Status</label>
              <div className="todo-detail-content">
                <span
                  className="status-badge"
                  style={{ backgroundColor: STATUS_COLORS[todo.status] }}
                >
                  {STATUS_LABELS[todo.status]}
                </span>
              </div>
            </div>

            {todo.createdAt && (
              <div className="todo-detail-section">
                <label className="todo-detail-label">Created</label>
                <div className="todo-detail-content todo-detail-content--muted">
                  {formatDateTime(todo.createdAt)}
                </div>
              </div>
            )}

            {todo.updatedAt && (
              <div className="todo-detail-section">
                <label className="todo-detail-label">Last Updated</label>
                <div className="todo-detail-content todo-detail-content--muted">
                  {formatDateTime(todo.updatedAt)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="todo-detail-panel__actions">
        {isEditing ? (
          <>
            <button
              className="btn btn--secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="btn btn--primary"
              onClick={handleSave}
            >
              Save
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn--danger"
              onClick={handleDelete}
            >
              Delete
            </button>
            <button
              className="btn btn--primary"
              onClick={handleEdit}
            >
              Edit
            </button>
          </>
        )}
      </div>
    </aside>
  );
};

export default TodoDetailPanel;
