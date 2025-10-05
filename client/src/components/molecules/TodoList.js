import TodoItem from './TodoItem';
import LoadingSpinner from '../atoms/LoadingSpinner';
import './TodoList.css';

const TodoList = ({ todos, loading, onUpdate, onDelete, onToggleStatus }) => {
  // Show loading only if we have no data yet
  if (loading && (!todos || todos.length === 0)) {
    return (
      <div className="todo-list-empty">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!todos || todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <svg
          className="todo-list-empty-icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p className="todo-list-empty-text">No todos for this date</p>
        <p className="todo-list-empty-subtext">Click "+ New Todo" to create one</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
};

export default TodoList;
