import { useMemo } from 'react';
import { format, parseISO, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, setHours, setMinutes } from 'date-fns';
import { WEEKDAYS_SHORT } from '../../constants';
import './MonthlyView.css';

const MonthlyView = ({
  todos,
  selectedDate,
  onDateChange,
  onTodoClick,
  onCreateTodo,
  onEditTodo,
  onDeleteTodo
}) => {
  // Get calendar grid dates
  const calendarDates = useMemo(() => {
    const monthStart = startOfMonth(selectedDate);
    const monthEnd = endOfMonth(selectedDate);
    const gridStart = startOfWeek(monthStart);
    const gridEnd = endOfWeek(monthEnd);

    const dates = [];
    let currentDate = gridStart;

    while (currentDate <= gridEnd) {
      dates.push(currentDate);
      currentDate = addDays(currentDate, 1);
    }

    return dates;
  }, [selectedDate]);

  // Filter and group todos by date
  const todosByDate = useMemo(() => {
    const grouped = {};

    todos.forEach(todo => {
      const todoDate = todo.datetime
        ? format(parseISO(todo.datetime), 'yyyy-MM-dd')
        : todo.date;
      if (!grouped[todoDate]) {
        grouped[todoDate] = [];
      }
      grouped[todoDate].push(todo);
    });

    // Sort todos by time within each date
    Object.keys(grouped).forEach(dateStr => {
      grouped[dateStr].sort((a, b) => {
        const timeA = a.datetime ? new Date(a.datetime) : new Date(a.date);
        const timeB = b.datetime ? new Date(b.datetime) : new Date(b.date);
        return timeA - timeB;
      });
    });

    return grouped;
  }, [todos]);

  const handlePreviousMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() - 1);
    onDateChange(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + 1);
    onDateChange(newDate);
  };

  const handleThisMonth = () => {
    onDateChange(new Date());
  };

  const handleDateClick = (date) => {
    const datetime = setMinutes(setHours(date, 9), 0);
    onCreateTodo(datetime.toISOString());
  };

  const handleTodoContextMenu = (e, todo) => {
    e.preventDefault();
    e.stopPropagation();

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

  const isToday = (date) => isSameDay(date, new Date());
  const isCurrentMonth = (date) => isSameMonth(date, selectedDate);

  return (
    <div className="monthly-view">
      <div className="monthly-view__header">
        <div className="monthly-view__header-left">
          <h1 className="monthly-view__title">{format(selectedDate, 'MMMM yyyy')}</h1>
        </div>
        <div className="monthly-view__header-right">
          <button className="btn-nav" onClick={handlePreviousMonth} aria-label="Previous month">
            ←
          </button>
          <button className="btn-nav btn-nav--today" onClick={handleThisMonth}>
            This Month
          </button>
          <button className="btn-nav" onClick={handleNextMonth} aria-label="Next month">
            →
          </button>
        </div>
      </div>

      <div className="monthly-view__content">
        <div className="monthly-view__calendar">
          {/* Weekday headers */}
          <div className="calendar-header">
            {WEEKDAYS_SHORT.map(day => (
              <div key={day} className="calendar-header__day">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="calendar-grid">
            {calendarDates.map(date => {
              const dateStr = format(date, 'yyyy-MM-dd');
              const dateTodos = todosByDate[dateStr] || [];
              const todayClass = isToday(date) ? 'calendar-cell--today' : '';
              const otherMonthClass = !isCurrentMonth(date) ? 'calendar-cell--other-month' : '';

              return (
                <div
                  key={dateStr}
                  className={`calendar-cell ${todayClass} ${otherMonthClass}`}
                  onMouseEnter={(e) => {
                    if (dateTodos.length === 0 && isCurrentMonth(date)) {
                      const btn = e.currentTarget.querySelector('.calendar-cell__add-btn');
                      if (btn) btn.style.opacity = '1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const btn = e.currentTarget.querySelector('.calendar-cell__add-btn');
                    if (btn) btn.style.opacity = '0';
                  }}
                >
                  <div className="calendar-cell__date">{format(date, 'd')}</div>

                  <div className="calendar-cell__content">
                    {dateTodos.length === 0 && isCurrentMonth(date) && (
                      <button
                        className="calendar-cell__add-btn"
                        onClick={() => handleDateClick(date)}
                        aria-label={`Add todo on ${format(date, 'MMM d, yyyy')}`}
                      >
                        +
                      </button>
                    )}

                    <div className="calendar-cell__todos">
                      {dateTodos.slice(0, 3).map(todo => (
                        <div
                          key={todo.id}
                          className="todo-dot"
                          data-priority={todo.priority}
                          onClick={(e) => {
                            e.stopPropagation();
                            onTodoClick(todo);
                          }}
                          onContextMenu={(e) => handleTodoContextMenu(e, todo)}
                          title={todo.title}
                        >
                          <span className="todo-dot__text">{todo.title}</span>
                        </div>
                      ))}
                      {dateTodos.length > 3 && (
                        <div className="todo-dot-more">+{dateTodos.length - 3} more</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyView;
