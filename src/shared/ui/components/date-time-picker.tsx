'use client';

import * as React from 'react';
import { CalendarIcon } from 'lucide-react';
import {
  addDays,
  format,
  isAfter,
  isBefore,
  isValid,
  parse,
  parseISO,
  startOfToday,
  subDays,
} from 'date-fns';
import { ru } from 'date-fns/locale';
import { Button } from '@/shared/ui/components/button';
import { Calendar } from '@/shared/ui/components/calendar';
import { Input } from '@/shared/ui/components/input';
import { Label } from '@/shared/ui/components/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/components/popover';

interface DateTimePickerProps {
  value?: string | null;
  onChange: (value: string | undefined | null) => void;
  placeholder?: string;
  availableDaysAgo?: number;
  availableDaysAhead?: number;
  showSeconds?: boolean;
  dateLabel?: string;
  timeLabel?: string;
  error?: boolean;
  withText?: boolean;
  textButton?: string;
}

export function DateTimePicker({
  value,
  onChange,
  placeholder = 'Введите дату',
  availableDaysAgo = 0,
  availableDaysAhead = 1460,
  showSeconds = true,
  dateLabel,
  timeLabel,
  error,
  withText,
  textButton,
}: DateTimePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [time, setTime] = React.useState('00:00');
  const today = startOfToday();
  const minDate = availableDaysAgo ? subDays(today, availableDaysAgo) : today;
  const maxDate = addDays(today, availableDaysAhead);

  const selectedDate = React.useMemo(() => {
    if (!value) return undefined;
    const d = parseISO(value);
    return isValid(d) ? d : undefined;
  }, [value]);

  const [dateInput, setDateInput] = React.useState('');
  const [month, setMonth] = React.useState<Date | undefined>(selectedDate);

  React.useEffect(() => {
    if (selectedDate) {
      const h = selectedDate.getHours().toString().padStart(2, '0');
      const m = selectedDate.getMinutes().toString().padStart(2, '0');
      const s = selectedDate.getSeconds().toString().padStart(2, '0');
      setTime(showSeconds ? `${h}:${m}:${s}` : `${h}:${m}`);
      setDateInput(format(selectedDate, 'dd.MM.yyyy'));
      setMonth(selectedDate);
    } else {
      setTime(showSeconds ? '00:00:00' : '00:00');
      setDateInput('');
    }
  }, [selectedDate, showSeconds]);

  function updateDateTime(newDate: Date | undefined, newTime: string) {
    if (!newDate) {
      onChange(undefined);
      return;
    }
    const [hours, minutes, secondsRaw] = newTime.split(':').map(Number);
    const seconds = showSeconds ? (secondsRaw ?? 0) : 0;

    const combined = new Date(newDate);
    combined.setHours(hours, minutes, seconds, 0);
    onChange(combined.toISOString());
  }

  function normalizeDateInput(input: string) {
    return input.replace(/[\/,]/g, '.');
  }

  function parseDateFromInput(input: string) {
    const normalized = normalizeDateInput(input);
    return parse(normalized, 'dd.MM.yyyy', new Date());
  }

  function handleDateInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDateInput(e.target.value);
  }

  function handleDateInputBlur() {
    const parsed = parseDateFromInput(dateInput);
    if (isValid(parsed)) {
      updateDateTime(parsed, time);
      setMonth(parsed);
    }
  }

  function handleDateInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const parsed = parseDateFromInput(dateInput);
      if (isValid(parsed)) {
        updateDateTime(parsed, time);
        setMonth(parsed);
        setOpen(false);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
    }
  }

  function handleTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newTime = e.target.value;
    setTime(newTime);
    updateDateTime(selectedDate, newTime);
  }

  function handleCalendarSelect(date: Date | undefined) {
    if (date) {
      updateDateTime(date, time);
      setDateInput(format(date, 'dd.MM.yyyy'));
      setMonth(date);
      setOpen(false);
    }
  }

  function disabledDate(date: Date) {
    return isBefore(date, minDate) || isAfter(date, maxDate);
  }

  return (
    <div className="flex gap-4 flex-wrap">
      <div className="flex flex-col gap-2 flex-grow min-w-[260px]">
        {dateLabel && (
          <Label htmlFor="date-input" className="px-1">
            {dateLabel}
          </Label>
        )}
        <div className="flex items-center relative">
          <Input
            id="date-input"
            value={dateInput}
            aria-invalid={error}
            placeholder={placeholder}
            className="pr-10"
            onChange={handleDateInputChange}
            onBlur={handleDateInputBlur}
            onKeyDown={handleDateInputKeyDown}
          />
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                type="button"
                className={`font-normal absolute top-1/2 right-2 size-6.5 ${withText && 'w-auto'} -translate-y-1/2`}
                tabIndex={-1}
                aria-label="Открыть календарь"
              >
                {withText && (
                  <span className="text-xs">{textButton ? textButton : 'Календарь'}</span>
                )}
                <CalendarIcon className="size-3.5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end"
              alignOffset={-8}
              sideOffset={10}
            >
              <Calendar
                mode="single"
                selected={selectedDate}
                captionLayout="dropdown"
                onSelect={handleCalendarSelect}
                disabled={disabledDate}
                month={month}
                onMonthChange={setMonth}
                startMonth={minDate}
                endMonth={maxDate}
                locale={ru}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {timeLabel && (
          <Label htmlFor="time-picker" className="px-1">
            {timeLabel}
          </Label>
        )}
        <Input
          type="time"
          id="time-picker"
          step={showSeconds ? 1 : 60}
          value={time}
          onChange={handleTimeChange}
          className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden"
        />
      </div>
    </div>
  );
}
