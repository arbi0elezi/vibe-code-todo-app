import { WEEKDAYS_SHORT } from '../../constants';
import {
  isInSameMonth,
  checkIsToday,
  areSameDay,
  formatDateForAPI,
  getTodosCountForDate
} from '../../utils/dateHelpers';
import './CalendarGrid.css';

const CalendarGrid = ({ calendarDays, currentMonth, selectedDate, todos, onDateClick }) => {
  return (
    <div className="calendar-grid">
      {/* Weekday headers */}
      <div className="calendar-weekdays">
        {WEEKDAYS_SHORT.map((day) => (
          <div key={day} className="calendar-weekday">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="calendar-days">
        {calendarDays.map((day, index) => {
          const isCurrentMonth = isInSameMonth(day, currentMonth);
          const isToday = checkIsToday(day);
          const isSelected = areSameDay(day, selectedDate);
          const todosCount = getTodosCountForDate(todos, day);
          const hasTodos = todosCount > 0;

          const dayClasses = `
            calendar-day
            ${!isCurrentMonth ? 'calendar-day-outside' : ''}
            ${isToday ? 'calendar-day-today' : ''}
            ${isSelected ? 'calendar-day-selected' : ''}
            ${hasTodos ? 'calendar-day-has-todos' : ''}
          `.trim().replace(/\s+/g, ' ');

          return (
            <button
              key={index}
              type="button"
              className={dayClasses}
              onClick={() => onDateClick(day)}
              aria-label={`${formatDateForAPI(day)}${hasTodos ? `, ${todosCount} todo${todosCount > 1 ? 's' : ''}` : ''}`}
            >
              <span className="calendar-day-number">{day.getDate()}</span>
              {hasTodos && (
                <span className="calendar-day-indicator">
                  {todosCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
