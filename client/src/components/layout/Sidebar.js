import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import ContextMenu from '../todo/ContextMenu';
import './Sidebar.css';

const Sidebar = ({
  todos,
  collapsed,
  onToggleCollapse,
  onTodoClick,
  onEditTodo,
  onDeleteTodo,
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

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__header">
        <button
          className="sidebar__toggle"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '→' : '←'}
        </button>
        {!collapsed && <h2 className="sidebar__title">Todos</h2>}
      </div>

      {!collapsed && (
        <div className="sidebar__content">
          {groupedTodos.length === 0 ? (
            <div className="sidebar__empty">
              <p>No todos yet</p>
            </div>
          ) : (
            groupedTodos.map(group => (
              <div key={group.date} className="sidebar__date-group">
                <div className="sidebar__date-header">
                  {formatDate(group.date)}
                </div>
                <div className="sidebar__todo-list">
                  {group.todos.map(todo => (
                    <div
                      key={todo.id}
                      className={`sidebar__todo-item ${selectedTodo?.id === todo.id ? 'sidebar__todo-item--selected' : ''}`}
                      onClick={() => onTodoClick(todo)}
                    >
                      <div className="sidebar__todo-content">
                        <div className="sidebar__todo-time">
                          {formatTime(todo)}
                        </div>
                        <div className="sidebar__todo-title">{todo.title}</div>
                        {todo.description && (
                          <div
                            className="sidebar__todo-description"
                            dangerouslySetInnerHTML={{ __html: todo.description.substring(0, 60) + '...' }}
                          />
                        )}
                      </div>
                      <ContextMenu
                        onEdit={() => onEditTodo(todo)}
                        onDelete={() => onDeleteTodo(todo.id)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
