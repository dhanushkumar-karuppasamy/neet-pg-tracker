import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

// Get last N days
export const getLastNDays = (days) => {
  const today = new Date();
  const startDate = subDays(today, days - 1);
  
  return eachDayOfInterval({
    start: startDate,
    end: today
  }).map(date => format(date, 'yyyy-MM-dd'));
};

// Get current week (Mon-Sun)
export const getCurrentWeek = () => {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 }); // Sunday
  
  return eachDayOfInterval({
    start: weekStart,
    end: weekEnd
  }).map(date => format(date, 'yyyy-MM-dd'));
};

// Get date range label
export const getDateRangeLabel = (range) => {
  switch (range) {
    case '7': 
      return 'Last 7 Days';
    case '30':
      return 'Last 30 Days';
    case 'all':
      return 'All Time';
    default:
      return 'Custom Range';
  }
};

// Format date for display
export const formatDateForDisplay = (dateString) => {
  return format(new Date(dateString), 'MMM dd');
};

// Group data by date
export const groupByDate = (data, dateField) => {
  const grouped = {};
  
  data.forEach(item => {
    const date = item[dateField];
    if (!grouped[date]) {
      grouped[date] = [];
    }
    grouped[date].push(item);
  });
  
  return grouped;
};
