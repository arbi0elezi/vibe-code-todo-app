import { useMemo } from 'react';
import { format, parseISO, startOfWeek, endOfWeek, addDays, setHours, setMinutes, isSameDay } from 'date-fns';
import { WEEKDAYS_SHORT } from '../../constants';
import './WeeklyView.css';

const WeeklyView = ({
  todos,
  selectedDate,
  onDateChange,
  onTodoClick,
  onCreateTodo,
  onEditTodo,
  onDeleteTodo
}) => {
  // Get week start and end
  const weekStart = useMemo(() => startOfWeek(selectedDate), [selectedDate]);
  const weekEnd = useMemo(() => endOfWeek(selectedDate), [selectedDate]);

  // Generate days of the week
  const weekDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      days.push(addDays(weekStart, i));
    }
    return days;
  }, [weekStart]);

  // Filter and group todos by day
  const todosByDay = useMemo(() => {
    const grouped = {};
    weekDays.forEach(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      grouped[dateStr] = [];
    });

    todos.forEach(todo => {
      const todoDate = todo.datetime
        ? format(parseISO(todo.datetime), 'yyyy-MM-dd')
        : todo.date;
      if (grouped[todoDate]) {
        grouped[todoDate].push(todo);
      }
    });

    // Sort todos by time within each day
    Object.keys(grouped).forEach(dateStr => {
      grouped[dateStr].sort((a, b) => {
        const timeA = a.datetime ? new Date(a.datetime) : new Date(a.date);
        const timeB = b.datetime ? new Date(b.datetime) : new Date(b.date);
        return timeA - timeB;
      });
    });

    return grouped;
  }, [todos, weekDays]);

  const handlePreviousWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    onDateChange(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    onDateChange(newDate);
  };

  const handleThisWeek = () => {
    onDateChange(new Date());
  };

  const handleDayClick = (day) => {
    const datetime = setMinutes(setHours(day, 9), 0);
    onCreateTodo(datetime.toISOString());
  };

  const handleTodoContextMenu = (e, todo) => {
    e.preventDefault();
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

  const formatTodoTime = (datetime) => {
    if (!datetime) return '';
    return format(parseISO(datetime), 'h:mm a');
  };

  const isToday = (day) => isSameDay(day, new Date());

  return (
    <div className="weekly-view">
      <div className="weekly-view__header">
        <div className="weekly-view__header-left">
          <h1 className="weekly-view__title">
            {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
          </h1>
        </div>
        <div className="weekly-view__header-right">
          <button className="btn-nav" onClick={handlePreviousWeek} aria-label="Previous week">
            ←
          </button>
          <button className="btn-nav btn-nav--today" onClick={handleThisWeek}>
            This Week
          </button>
          <button className="btn-nav" onClick={handleNextWeek} aria-label="Next week">
            →
          </button>
        </div>
      </div>

      <div className="weekly-view__content">
        <div className="weekly-view__grid">
          {weekDays.map((day, index) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const dayTodos = todosByDay[dateStr] || [];
            const todayClass = isToday(day) ? 'day-column--today' : '';

            return (
              <div key={dateStr} className={`day-column ${todayClass}`}>
                <div className="day-column__header">
                  <div className="day-column__weekday">{WEEKDAYS_SHORT[index]}</div>
                  <div className="day-column__date">{format(day, 'd')}</div>
                </div>

                <div
                  className="day-column__content"
                  onMouseEnter={(e) => {
                    if (dayTodos.length === 0) {
                      const btn = e.currentTarget.querySelector('.day-column__add-btn');
                      if (btn) btn.style.opacity = '1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const btn = e.currentTarget.querySelector('.day-column__add-btn');
                    if (btn) btn.style.opacity = '0';
                  }}
                >
                  {dayTodos.length === 0 && (
                    <button
                      className="day-column__add-btn"
                      onClick={() => handleDayClick(day)}
                      aria-label={`Add todo on ${format(day, 'EEEE, MMM d')}`}
                    >
                      +
                    </button>
                  )}

                  <div className="day-column__todos">
                    {dayTodos.map(todo => (
                      <div
                        key={todo.id}
                        className="todo-card-compact"
                        onClick={() => onTodoClick(todo)}
                        onContextMenu={(e) => handleTodoContextMenu(e, todo)}
                      >
                        {todo.datetime && (
                          <div className="todo-card-compact__time">{formatTodoTime(todo.datetime)}</div>
                        )}
                        <div className="todo-card-compact__title">{todo.title}</div>
                        <div className="todo-card-compact__badges">
                          <span
                            className="todo-card-compact__priority"
                            data-priority={todo.priority}
                          />
                          <span
                            className="todo-card-compact__status"
                            data-status={todo.status}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeeklyView;
