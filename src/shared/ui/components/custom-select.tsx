'use client';

import * as React from 'react';
import { Button } from '@/shared/ui/components/button';
import { Check, ChevronDown, X } from 'lucide-react';
import { cn } from '@/shared/ui/utils';

type Option = { label: string | number; value: string | number };

interface CustomSelectProps {
  value?: string | number;
  onChange: (value: string | number | undefined) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  maxHeight?: number;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = 'Выберите...',
  disabled = false,
  maxHeight = 300,
}: CustomSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [filter, setFilter] = React.useState('');
  const [availableHeight, setAvailableHeight] = React.useState(maxHeight);
  const [position, setPosition] = React.useState<'bottom' | 'top'>('bottom');

  const containerRef = React.useRef<HTMLDivElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);
  const filteredOptions = options.filter((o) =>
    String(o.label).toLowerCase().includes(filter.toLowerCase())
  );

  const calculateAvailableSpace = React.useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    let spaceBelow = window.innerHeight - rect.bottom - 16;
    let spaceAbove = rect.top - 16;

    let parent: HTMLElement | null = containerRef.current.parentElement;
    while (parent && parent !== document.body) {
      const style = getComputedStyle(parent);
      if (/(auto|scroll)/.test(style.overflow + style.overflowY) || style.position === 'fixed') {
        const parentRect = parent.getBoundingClientRect();
        spaceBelow = parentRect.bottom - rect.bottom - 16;
        spaceAbove = rect.top - parentRect.top - 16;
        break;
      }
      parent = parent.parentElement;
    }

    if (spaceBelow >= maxHeight || spaceBelow >= spaceAbove) {
      setPosition('bottom');
      setAvailableHeight(Math.min(spaceBelow, maxHeight));
    } else {
      setPosition('top');
      setAvailableHeight(Math.min(spaceAbove, maxHeight));
    }
  }, [maxHeight]);

  // пересчёт позиции при открытии
  React.useLayoutEffect(() => {
    if (open) calculateAvailableSpace();
  }, [open, calculateAvailableSpace]);

  // слушаем resize и scroll
  React.useEffect(() => {
    if (!open) return;
    const handle = () => requestAnimationFrame(calculateAvailableSpace);
    window.addEventListener('resize', handle);
    window.addEventListener('scroll', handle, true);
    return () => {
      window.removeEventListener('resize', handle);
      window.removeEventListener('scroll', handle, true);
    };
  }, [open, calculateAvailableSpace]);

  // закрытие по клику вне компонента
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setFilter('');
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div className="relative w-full" ref={containerRef}>
      <Button
        variant="outline"
        role="combobox"
        aria-expanded={open}
        disabled={disabled}
        className={cn('w-full justify-between font-normal pr-24')}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="truncate">{selected?.label || placeholder}</span>
        <ChevronDown className="h-4 w-4 opacity-50 ml-2" />
      </Button>
      <div className="absolute top-1/2 right-8 flex items-center gap-2 z-10 -translate-y-1/2 pointer-events-none">
        {selected && (
          <Button
            variant="ghost"
            type="button"
            className="font-normal w-auto h-6 px-1 flex items-center gap-1 pointer-events-auto"
            tabIndex={-1}
            aria-label="Очистить"
            onClick={(e) => {
              e.stopPropagation();
              onChange(undefined);
            }}
          >
            <span className="text-xs">Очистить</span>
            <X className="size-3.5" />
          </Button>
        )}
      </div>

      {open && (
        <div
          ref={dropdownRef}
          className={cn(
            'absolute z-50 w-full rounded-md border bg-popover shadow-lg flex flex-col overflow-hidden transition-all duration-150',
            position === 'top' ? 'bottom-full mb-1' : 'top-full mt-1'
          )}
          style={{ maxHeight: availableHeight }}
        >
          <input
            type="text"
            className="px-3 py-2 border-b outline-none w-full text-sm"
            placeholder="Поиск..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            autoFocus
            onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          />
          <ul
            role="listbox"
            className="overflow-y-auto"
            style={{ maxHeight: availableHeight - 48 }}
          >
            {filteredOptions.length === 0 && (
              <li className="px-3 py-2 text-muted-foreground">Ничего не найдено</li>
            )}
            {filteredOptions.map((option, i) => (
              <li
                key={option.value}
                className={cn(
                  'cursor-pointer px-3 py-2 hover:bg-accent hover:text-accent-foreground flex items-center gap-2 text-sm',
                  selected?.value === option.value && 'bg-accent font-semibold',
                  i === 0 && 'first:rounded-t-md',
                  i === filteredOptions.length - 1 && 'last:rounded-b-md'
                )}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                  setFilter('');
                }}
              >
                {selected?.value === option.value && <Check className="h-4 w-4" />}
                <span className="flex-1">{option.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
