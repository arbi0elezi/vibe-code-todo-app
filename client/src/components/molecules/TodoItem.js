import { useState } from 'react';
import { PRIORITY_COLORS, STATUS_LABELS, PRIORITY_LABELS } from '../../constants';
import { formatDateForDisplay, parseDate } from '../../utils/dateHelpers';
import Button from '../atoms/Button';
import './TodoItem.css';

const TodoItem = ({ todo, onUpdate, onDelete, onToggleStatus }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleStatus = () => {
    onToggleStatus(todo.id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  };

  const priorityColor = PRIORITY_COLORS[todo.priority];
  const isCompleted = todo.status === 'completed';

  return (
    <div className={`todo-item ${isCompleted ? 'todo-item-completed' : ''}`}>
      <div className="todo-item-header">
        <div className="todo-item-checkbox">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={handleToggleStatus}
            className="todo-checkbox"
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`} className="sr-only">
            Mark as {isCompleted ? 'incomplete' : 'complete'}
          </label>
        </div>

        <div className="todo-item-content" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="todo-item-title-row">
            <h4 className={`todo-item-title ${isCompleted ? 'todo-item-title-completed' : ''}`}>
              {todo.title}
            </h4>
            <div className="todo-item-badges">
              <span
                className="todo-priority-badge"
                style={{ backgroundColor: priorityColor }}
              >
                {PRIORITY_LABELS[todo.priority]}
              </span>
              <span className={`todo-status-badge todo-status-${todo.status}`}>
                {STATUS_LABELS[todo.status]}
              </span>
            </div>
          </div>

          {todo.description && isExpanded && (
            <p className="todo-item-description">{todo.description}</p>
          )}

          <div className="todo-item-meta">
            <span className="todo-item-date">
              {formatDateForDisplay(parseDate(todo.date))}
            </span>
          </div>
        </div>

        <div className="todo-item-actions">
          <Button
            variant="ghost"
            size="small"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            <svg
              className={`todo-expand-icon ${isExpanded ? 'todo-expand-icon-open' : ''}`}
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </Button>
          <Button
            variant="ghost"
            size="small"
            onClick={handleDelete}
            aria-label="Delete todo"
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
