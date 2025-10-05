import { useState } from 'react';
import { CALENDAR_VIEW_TYPES } from '../../constants';
import DailyView from './DailyView';
import WeeklyView from './WeeklyView';
import MonthlyView from './MonthlyView';
import './CalendarView.css';

const CalendarView = ({
  todos,
  selectedDate,
  onDateChange,
  onTodoClick,
  onCreateTodo,
  onEditTodo,
  onDeleteTodo
}) => {
  const [calendarViewType, setCalendarViewType] = useState(CALENDAR_VIEW_TYPES.DAILY);

  const renderCalendarView = () => {
    const viewProps = {
      todos,
      selectedDate,
      onDateChange,
      onTodoClick,
      onCreateTodo,
      onEditTodo,
      onDeleteTodo
    };

    switch (calendarViewType) {
      case CALENDAR_VIEW_TYPES.DAILY:
        return <DailyView {...viewProps} />;
      case CALENDAR_VIEW_TYPES.WEEKLY:
        return <WeeklyView {...viewProps} />;
      case CALENDAR_VIEW_TYPES.MONTHLY:
        return <MonthlyView {...viewProps} />;
      default:
        return <DailyView {...viewProps} />;
    }
  };

  return (
    <div className="calendar-view">
      <div className="calendar-view__tabs">
        <button
          className={`calendar-tab ${calendarViewType === CALENDAR_VIEW_TYPES.DAILY ? 'calendar-tab--active' : ''}`}
          onClick={() => setCalendarViewType(CALENDAR_VIEW_TYPES.DAILY)}
        >
          📅 Daily
        </button>
        <button
          className={`calendar-tab ${calendarViewType === CALENDAR_VIEW_TYPES.WEEKLY ? 'calendar-tab--active' : ''}`}
          onClick={() => setCalendarViewType(CALENDAR_VIEW_TYPES.WEEKLY)}
        >
          📆 Weekly
        </button>
        <button
          className={`calendar-tab ${calendarViewType === CALENDAR_VIEW_TYPES.MONTHLY ? 'calendar-tab--active' : ''}`}
          onClick={() => setCalendarViewType(CALENDAR_VIEW_TYPES.MONTHLY)}
        >
          🗓️ Monthly
        </button>
      </div>
      <div className="calendar-view__content">
        {renderCalendarView()}
      </div>
    </div>
  );
};

export default CalendarView;
