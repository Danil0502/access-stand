import { format, parse, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

export function formatDate(date: Date | string) {
  let parsedDate: Date;

  if (date instanceof Date) {
    parsedDate = date;
  } else if (/^\d{2}\.\d{2}\.\d{4}$/.test(date)) {
    parsedDate = parse(date, 'dd.MM.yyyy', new Date());
  } else {
    parsedDate = parseISO(date);
  }

  return format(parsedDate, 'dd.MM.yyyy', { locale: ru });
}
