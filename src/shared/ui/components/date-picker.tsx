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

interface DatePickerProps {
  value?: string | null;
  onChange: (value: string | undefined | null) => void;
  placeholder?: string;
  availableDaysAgo?: number;
  availableDaysAhead?: number;
  dateLabel?: string;
  error?: boolean;
  withText?: boolean;
  textButton?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Введите дату',
  availableDaysAgo = 0,
  availableDaysAhead = 1460,
  dateLabel,
  error,
  withText,
  textButton,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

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
      setDateInput(format(selectedDate, 'dd.MM.yyyy'));
      setMonth(selectedDate);
    } else {
      setDateInput('');
    }
  }, [selectedDate]);

  function updateDate(date: Date | undefined) {
    if (!date) {
      onChange(undefined);
      return;
    }

    const clean = new Date(date);
    clean.setHours(0, 0, 0, 0);
    onChange(clean.toISOString());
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
      updateDate(parsed);
      setMonth(parsed);
      setDateInput(format(parsed, 'dd.MM.yyyy'));
    }
  }

  function handleDateInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const parsed = parseDateFromInput(dateInput);
      if (isValid(parsed)) {
        updateDate(parsed);
        setMonth(parsed);
        setDateInput(format(parsed, 'dd.MM.yyyy'));
        setOpen(false);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
    }
  }

  function handleCalendarSelect(date: Date | undefined) {
    if (date) {
      updateDate(date);
      setDateInput(format(date, 'dd.MM.yyyy'));
      setMonth(date);
      setOpen(false);
    }
  }

  function disabledDate(date: Date) {
    return isBefore(date, minDate) || isAfter(date, maxDate);
  }

  return (
    <div className="flex flex-col gap-2 min-w-[210px]">
      {dateLabel && (
        <Label htmlFor="date-input" className="px-1">
          {dateLabel}
        </Label>
      )}
      <div className="flex items-center relative">
        <Input
          id="date-input"
          value={dateInput}
          placeholder={placeholder}
          className="pr-10"
          aria-invalid={error}
          onChange={handleDateInputChange}
          onBlur={handleDateInputBlur}
          onKeyDown={handleDateInputKeyDown}
          spellCheck={false}
          autoComplete="off"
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
              {withText && <span className="text-xs">{textButton ? textButton : 'Календарь'}</span>}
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
  );
}
