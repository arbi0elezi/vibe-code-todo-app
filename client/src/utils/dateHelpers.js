import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameDay, isSameMonth, isToday, parseISO } from 'date-fns';
import { DATE_FORMAT, DISPLAY_DATE_FORMAT, MONTH_YEAR_FORMAT } from '../constants';

// Format date to API format (yyyy-MM-dd)
export const formatDateForAPI = (date) => {
  return format(date, DATE_FORMAT);
};

// Format date for display (MMM dd, yyyy)
export const formatDateForDisplay = (date) => {
  return format(date, DISPLAY_DATE_FORMAT);
};

// Format month and year (MMMM yyyy)
export const formatMonthYear = (date) => {
  return format(date, MONTH_YEAR_FORMAT);
};

// Parse date string to Date object
export const parseDate = (dateString) => {
  return parseISO(dateString);
};

// Check if date is today
export const checkIsToday = (date) => {
  return isToday(date);
};

// Check if two dates are same day
export const areSameDay = (date1, date2) => {
  return isSameDay(date1, date2);
};

// Check if date is in same month
export const isInSameMonth = (date, month) => {
  return isSameMonth(date, month);
};

// Get calendar grid for a month (42 days - 6 weeks)
export const getCalendarDays = (date) => {
  const start = startOfWeek(startOfMonth(date));
  const end = endOfWeek(endOfMonth(date));
  
  const days = [];
  let day = start;
  
  while (day <= end) {
    days.push(day);
    day = addDays(day, 1);
  }
  
  // Ensure we have exactly 42 days (6 weeks)
  while (days.length < 42) {
    days.push(addDays(days[days.length - 1], 1));
  }
  
  return days;
};

// Get todos grouped by date
export const groupTodosByDate = (todos) => {
  return todos.reduce((acc, todo) => {
    const date = todo.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(todo);
    return acc;
  }, {});
};

// Get todos count for a specific date
export const getTodosCountForDate = (todos, date) => {
  const dateString = formatDateForAPI(date);
  return todos.filter(todo => todo.date === dateString).length;
};

// Get todos for a specific date
export const getTodosForDate = (todos, date) => {
  const dateString = formatDateForAPI(date);
  return todos.filter(todo => todo.date === dateString);
};
