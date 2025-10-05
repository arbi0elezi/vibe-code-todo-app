import { useMemo } from 'react';
import { format, parseISO, setHours, setMinutes } from 'date-fns';
import { HOURS } from '../../constants';
import './DailyView.css';

const DailyView = ({
  todos,
  selectedDate,
  onDateChange,
  onTodoClick,
  onCreateTodo,
  onEditTodo,
  onDeleteTodo
}) => {
  // Filter todos for selected date
  const todosForDate = useMemo(() => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return todos.filter(todo => {
      const todoDate = todo.datetime
        ? format(parseISO(todo.datetime), 'yyyy-MM-dd')
        : todo.date;
      return todoDate === dateStr;
    });
  }, [todos, selectedDate]);

  // Group todos by hour
  const todosByHour = useMemo(() => {
    const grouped = {};
    todosForDate.forEach(todo => {
      if (todo.datetime) {
        const hour = parseISO(todo.datetime).getHours();
        if (!grouped[hour]) grouped[hour] = [];
        grouped[hour].push(todo);
      }
    });
    return grouped;
  }, [todosForDate]);

  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const handleToday = () => {
    onDateChange(new Date());
  };

  const handleTimeSlotClick = (hour) => {
    const datetime = setMinutes(setHours(selectedDate, hour), 0);
    onCreateTodo(datetime.toISOString());
  };

  const handleTodoContextMenu = (e, todo) => {
    e.preventDefault();
    // Create a context menu on right-click
    const menu = document.createElement('div');
    menu.className = 'calendar-context-menu';
    menu.innerHTML = `
      <button class="calendar-context-menu__item" data-action="edit">✏️ Edit</button>
      <button class="calendar-context-menu__item calendar-context-menu__item--danger" data-action="delete">🗑️ Delete</button>
    `;
    menu.style.position = 'fixed';
    menu.style.left = `${e.clientX}px`;
    menu.style.top = `${e.clientY}px`;
    menu.style.zIndex = '9999';

    const handleMenuClick = (e) => {
      const action = e.target.closest('[data-action]')?.dataset.action;
      if (action === 'edit') {
        onEditTodo(todo);
      } else if (action === 'delete') {
        onDeleteTodo(todo.id);
      }
      menu.remove();
      document.removeEventListener('click', handleOutsideClick);
    };

    const handleOutsideClick = () => {
      menu.remove();
      document.removeEventListener('click', handleOutsideClick);
    };

    menu.addEventListener('click', handleMenuClick);
    document.addEventListener('click', handleOutsideClick);
    document.body.appendChild(menu);
  };

  const formatTime = (hour) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  const formatTodoTime = (datetime) => {
    return format(parseISO(datetime), 'h:mm a');
  };

  return (
    <div className="daily-view">
      <div className="daily-view__header">
        <div className="daily-view__header-left">
          <h1 className="daily-view__title">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</h1>
        </div>
        <div className="daily-view__header-right">
          <button className="btn-nav" onClick={handlePreviousDay} aria-label="Previous day">
            ←
          </button>
          <button className="btn-nav btn-nav--today" onClick={handleToday}>
            Today
          </button>
          <button className="btn-nav" onClick={handleNextDay} aria-label="Next day">
            →
          </button>
        </div>
      </div>

      <div className="daily-view__content">
        <div className="daily-view__timeline">
          {HOURS.map(hour => (
            <div key={hour} className="time-slot">
              <div className="time-slot__time">{formatTime(hour)}</div>
              <div
                className="time-slot__content"
                onMouseEnter={(e) => {
                  const btn = e.currentTarget.querySelector('.time-slot__add-btn');
                  if (btn) btn.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  const btn = e.currentTarget.querySelector('.time-slot__add-btn');
                  if (btn) btn.style.opacity = '0';
                }}
              >
                <button
                  className="time-slot__add-btn"
                  onClick={() => handleTimeSlotClick(hour)}
                  aria-label={`Add todo at ${formatTime(hour)}`}
                >
                  +
                </button>

                {todosByHour[hour]?.map(todo => (
                  <div
                    key={todo.id}
                    className="todo-card"
                    onClick={() => onTodoClick(todo)}
                    onContextMenu={(e) => handleTodoContextMenu(e, todo)}
                  >
                    <div className="todo-card__time">{formatTodoTime(todo.datetime)}</div>
                    <div className="todo-card__title">{todo.title}</div>
                    {todo.description && (
                      <div
                        className="todo-card__description"
                        dangerouslySetInnerHTML={{
                          __html: todo.description.substring(0, 100) + (todo.description.length > 100 ? '...' : '')
                        }}
                      />
                    )}
                    <div className="todo-card__footer">
                      <span
                        className="todo-card__priority"
                        data-priority={todo.priority}
                      >
                        {todo.priority}
                      </span>
                      <span
                        className="todo-card__status"
                        data-status={todo.status}
                      >
                        {todo.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailyView;
