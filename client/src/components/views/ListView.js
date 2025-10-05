import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import ContextMenu from '../todo/ContextMenu';
import './ListView.css';

const ListView = ({
  todos,
  onTodoClick,
  onEditTodo,
  onDeleteTodo,
  onCreateTodo,
  selectedTodo
}) => {
  // Group todos by date, sorted descending
  const groupedTodos = useMemo(() => {
    const groups = {};

    todos.forEach(todo => {
      const dateKey = todo.datetime ? format(parseISO(todo.datetime), 'yyyy-MM-dd') : todo.date;
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(todo);
    });

    // Sort todos within each group by time (descending)
    Object.keys(groups).forEach(dateKey => {
      groups[dateKey].sort((a, b) => {
        const timeA = a.datetime ? new Date(a.datetime) : new Date(a.date);
        const timeB = b.datetime ? new Date(b.datetime) : new Date(b.date);
        return timeB - timeA; // Descending order
      });
    });

    // Sort dates descending
    return Object.keys(groups)
      .sort((a, b) => new Date(b) - new Date(a))
      .map(date => ({
        date,
        todos: groups[date]
      }));
  }, [todos]);

  const formatDate = (dateStr) => {
    const date = parseISO(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return 'Today';
    } else if (format(date, 'yyyy-MM-dd') === format(yesterday, 'yyyy-MM-dd')) {
      return 'Yesterday';
    }
    return format(date, 'MMM dd, yyyy');
  };

  const formatTime = (todo) => {
    if (todo.datetime) {
      return format(parseISO(todo.datetime), 'h:mm a');
    }
    return '';
  };

  const handleCreateTodo = () => {
    const now = new Date();
    onCreateTodo(now.toISOString());
  };

  return (
    <div className="list-view">
      <div className="list-view__header">
        <h1 className="list-view__title">All Todos</h1>
        <button className="btn-create" onClick={handleCreateTodo}>
          + New Todo
        </button>
      </div>

      <div className="list-view__content">
        {groupedTodos.length === 0 ? (
          <div className="list-view__empty">
            <p>No todos yet</p>
            <p className="list-view__empty-hint">Click "+ New Todo" to create one</p>
          </div>
        ) : (
          groupedTodos.map(group => (
            <div key={group.date} className="list-view__date-group">
              <div className="list-view__date-header">
                {formatDate(group.date)}
              </div>
              <div className="list-view__todo-list">
                {group.todos.map(todo => (
                  <div
                    key={todo.id}
                    className={`list-view__todo-item ${selectedTodo?.id === todo.id ? 'list-view__todo-item--selected' : ''}`}
                  >
                    <div
                      className="list-view__todo-content"
                      onClick={() => onTodoClick(todo)}
                    >
                      <div className="list-view__todo-header">
                        <div className="list-view__todo-time">{formatTime(todo)}</div>
                        <div className="list-view__todo-badges">
                          <span
                            className="list-view__priority-badge"
                            data-priority={todo.priority}
                          />
                          <span
                            className="list-view__status-badge"
                            data-status={todo.status}
                          />
                        </div>
                      </div>
                      <div className="list-view__todo-title">{todo.title}</div>
                      {todo.description && (
                        <div
                          className="list-view__todo-description"
                          dangerouslySetInnerHTML={{ __html: todo.description.substring(0, 150) + (todo.description.length > 150 ? '...' : '') }}
                        />
                      )}
                    </div>
                    <div className="list-view__todo-menu">
                      <ContextMenu
                        onEdit={() => onEditTodo(todo)}
                        onDelete={() => onDeleteTodo(todo.id)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListView;
