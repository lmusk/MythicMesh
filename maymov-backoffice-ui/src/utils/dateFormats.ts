// utils/dateFormats.ts
import { format } from 'date-fns';

export const formatDateTime = (date: Date | string | number): string => {
  return format(new Date(date), 'dd/MM-YYY hh-mm-ss');
};
