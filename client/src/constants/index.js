// Application Constants

// Main View Types (Top Level)
export const MAIN_VIEW_TYPES = {
  LIST: 'list',
  CALENDAR: 'calendar'
};

// Calendar Sub-View Types
export const CALENDAR_VIEW_TYPES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly'
};

// Legacy export for backward compatibility
export const VIEW_TYPES = CALENDAR_VIEW_TYPES;

export const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

export const STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
};

// Hours for daily view (24-hour format)
export const HOURS = Array.from({ length: 24 }, (_, i) => i);

// Days of week for weekly view
export const DAYS_OF_WEEK_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

export const PRIORITY_LABELS = {
  [PRIORITY.LOW]: 'Low',
  [PRIORITY.MEDIUM]: 'Medium',
  [PRIORITY.HIGH]: 'High'
};

export const STATUS_LABELS = {
  [STATUS.PENDING]: 'Pending',
  [STATUS.IN_PROGRESS]: 'In Progress',
  [STATUS.COMPLETED]: 'Completed'
};

export const PRIORITY_COLORS = {
  [PRIORITY.LOW]: '#10b981',
  [PRIORITY.MEDIUM]: '#f59e0b',
  [PRIORITY.HIGH]: '#ef4444'
};

export const STATUS_COLORS = {
  [STATUS.PENDING]: '#6b7280',
  [STATUS.IN_PROGRESS]: '#3b82f6',
  [STATUS.COMPLETED]: '#10b981'
};

export const PRIORITY_OPTIONS = [
  { value: PRIORITY.LOW, label: PRIORITY_LABELS[PRIORITY.LOW] },
  { value: PRIORITY.MEDIUM, label: PRIORITY_LABELS[PRIORITY.MEDIUM] },
  { value: PRIORITY.HIGH, label: PRIORITY_LABELS[PRIORITY.HIGH] }
];

export const STATUS_OPTIONS = [
  { value: STATUS.PENDING, label: STATUS_LABELS[STATUS.PENDING] },
  { value: STATUS.IN_PROGRESS, label: STATUS_LABELS[STATUS.IN_PROGRESS] },
  { value: STATUS.COMPLETED, label: STATUS_LABELS[STATUS.COMPLETED] }
];

export const DATE_FORMAT = 'yyyy-MM-dd';
export const DISPLAY_DATE_FORMAT = 'MMM dd, yyyy';
export const MONTH_YEAR_FORMAT = 'MMMM yyyy';

export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const API_TIMEOUT = 10000;
export const DEBOUNCE_DELAY = 300;
