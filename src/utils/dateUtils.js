import { format, addDays, isToday, isPast } from 'date-fns';

// Format date to YYYY-MM-DD
export const formatDate = (date) => {
  return format(date, 'yyyy-MM-dd');
};

// Get today's date formatted
export const getTodayDate = () => {
  return formatDate(new Date());
};

// Add days to a date
export const addDaysToDate = (date, days) => {
  return addDays(new Date(date), days);
};

// Check if date is today
export const checkIsToday = (date) => {
  return isToday(new Date(date));
};

// Check if date is in the past
export const checkIsPast = (date) => {
  return isPast(new Date(date));
};

// Get revision date (4 days after completion)
export const getRevisionDate = (completionDate) => {
  return formatDate(addDaysToDate(completionDate, 4));
};

// Format time for display (e.g., "04:15 AM")
export const formatTime = (timeString) => {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

// Get current time block
export const getCurrentBlock = (timetable) => {
  const now = new Date();
  const currentTime = format(now, 'HH:mm');
  
  return timetable.find(block => {
    return currentTime >= block.startTime && currentTime < block.endTime;
  });
};