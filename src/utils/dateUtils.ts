import { format, isToday, isYesterday } from 'date-fns';

export const formatChatDate = (date: string | Date) => {
  const d = new Date(date);
  if (isToday(d)) return format(d, 'HH:mm');
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'MM/dd/yy');
};