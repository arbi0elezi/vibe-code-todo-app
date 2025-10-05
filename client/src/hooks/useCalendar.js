import { useState, useMemo } from 'react';
import { addMonths, subMonths, startOfMonth } from 'date-fns';
import { getCalendarDays, formatMonthYear, formatDateForAPI } from '../utils/dateHelpers';

export const useCalendar = (initialDate = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [selectedDate, setSelectedDate] = useState(null);

  // Get calendar grid (42 days)
  const calendarDays = useMemo(() => {
    return getCalendarDays(currentDate);
  }, [currentDate]);

  // Get current month/year display
  const monthYearDisplay = useMemo(() => {
    return formatMonthYear(currentDate);
  }, [currentDate]);

  // Get first day of current month
  const currentMonthStart = useMemo(() => {
    return startOfMonth(currentDate);
  }, [currentDate]);

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(prev => subMonths(prev, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => addMonths(prev, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const goToDate = (date) => {
    setCurrentDate(date);
  };

  const selectDate = (date) => {
    setSelectedDate(date);
  };

  const clearSelection = () => {
    setSelectedDate(null);
  };

  // Get selected date in API format
  const selectedDateString = useMemo(() => {
    return selectedDate ? formatDateForAPI(selectedDate) : null;
  }, [selectedDate]);

  return {
    currentDate,
    selectedDate,
    selectedDateString,
    calendarDays,
    monthYearDisplay,
    currentMonthStart,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    goToDate,
    selectDate,
    clearSelection
  };
};

export default useCalendar;
