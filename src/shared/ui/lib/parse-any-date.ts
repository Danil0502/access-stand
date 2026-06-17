import { parse, parseISO, isDate } from 'date-fns';

export function parseAnyDate(date: string | Date): Date {
  if (isDate(date)) return date as Date;
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(date)) {
    return parse(date, 'dd.MM.yyyy', new Date());
  }
  return parseISO(date);
}
