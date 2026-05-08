import { format, parseISO, addDays, isAfter, isBefore, isValid, differenceInDays } from 'date-fns';

export const formatDateForAPI = (date: string | Date): string => {
  if (typeof date === 'string') {
    return format(parseISO(date), 'yyyy-MM-dd');
  }
  return format(date, 'yyyy-MM-dd');
};

export const formatDateForUI = (date: string): string => {
  if (!date) return '';
  try {
    return format(parseISO(date), 'MMM dd, yyyy');
  } catch (e) {
    return date;
  }
};

export const getTodayStr = () => format(new Date(), 'yyyy-MM-dd');
export const getTomorrowStr = () => format(addDays(new Date(), 1), 'yyyy-MM-dd');

export const isValidDate = (dateStr: string) => {
  if (!dateStr) return false;
  const date = parseISO(dateStr);
  return isValid(date);
};

export const validateDateRange = (checkIn: string, checkOut: string) => {
  if (!isValidDate(checkIn) || !isValidDate(checkOut)) {
    return { isValid: false, error: 'Invalid dates' };
  }

  const checkInDate = parseISO(checkIn);
  const checkOutDate = parseISO(checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (isBefore(checkInDate, today)) {
    return { isValid: false, error: 'Check-in cannot be in the past' };
  }

  if (!isAfter(checkOutDate, checkInDate)) {
    return { isValid: false, error: 'Check-out must be after check-in' };
  }

  const stayDays = differenceInDays(checkOutDate, checkInDate);
  if (stayDays > 30) {
    return { isValid: false, error: 'Maximum stay is 30 days' };
  }

  return { isValid: true, error: null };
};

export const autoCorrectDates = (checkIn: string, checkOut: string) => {
  if (!isValidDate(checkIn)) return { checkIn, checkOut };

  const checkInDate = parseISO(checkIn);
  let newCheckOut = checkOut;

  if (!isValidDate(checkOut) || !isAfter(parseISO(checkOut), checkInDate)) {
    newCheckOut = format(addDays(checkInDate, 1), 'yyyy-MM-dd');
  }

  return { checkIn, checkOut: newCheckOut };
};
