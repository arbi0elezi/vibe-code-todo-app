import { useCalendar } from '../../hooks/useCalendar';
import CalendarGrid from './CalendarGrid';
import Button from '../atoms/Button';
import './CalendarView.css';

const CalendarView = ({ todos, selectedDate, onDateSelect }) => {
  const {
    currentMonth,
    calendarDays,
    monthYearDisplay,
    nextMonth,
    previousMonth,
    goToToday
  } = useCalendar(selectedDate);

  const handleDateClick = (date) => {
    onDateSelect(date);
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h2 className="calendar-title">{monthYearDisplay}</h2>
        <div className="calendar-nav">
          <Button
            variant="ghost"
            size="small"
            onClick={previousMonth}
            aria-label="Previous month"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <Button
            variant="outline"
            size="small"
            onClick={goToToday}
          >
            Today
          </Button>
          <Button
            variant="ghost"
            size="small"
            onClick={nextMonth}
            aria-label="Next month"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
      </div>

      <CalendarGrid
        calendarDays={calendarDays}
        currentMonth={currentMonth}
        selectedDate={selectedDate}
        todos={todos}
        onDateClick={handleDateClick}
      />
    </div>
  );
};

export default CalendarView;
