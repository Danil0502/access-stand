import { differenceInDays } from 'date-fns';
import { formatDate } from '@/shared/ui/lib/format-date';
import { parseAnyDate } from '@/shared/ui/lib/parse-any-date';

export const dateLeft = (endDate: Date | string, startDate?: Date | string) => {
  const end = parseAnyDate(endDate);
  const start = startDate ? parseAnyDate(startDate) : null;

  const today = new Date();
  const daysLeft = Math.max(0, differenceInDays(end, today));

  const getDayText = (days: number) => {
    if (days % 100 >= 11 && days % 100 <= 19) return 'дней';
    switch (days % 10) {
      case 1:
        return 'день';
      case 2:
      case 3:
      case 4:
        return 'дня';
      default:
        return 'дней';
    }
  };

  const formattedStartDate = startDate ? formatDate(startDate) : '';
  const formattedEndDate = endDate ? formatDate(endDate) : '';

  return {
    statusText: daysLeft > 0 ? `Еще ${daysLeft} ${getDayText(daysLeft)}` : 'Завершено',
    tooltipContent: start
      ? `С: ${formattedStartDate}\nПо: ${formattedEndDate}`
      : `По: ${formattedEndDate}`,
  };
};
