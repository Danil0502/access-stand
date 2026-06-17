'use client';

import * as React from 'react';
import { Check, ChevronDown, ChevronRight, X, Expand, Minimize2, Minus } from 'lucide-react';
import { cn } from '@/shared/ui/utils';
import { Button } from '@/shared/ui/components/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/components/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/shared/ui/components/command';
import { Select } from '@/shared/api';

interface GroupConfig {
  enabled: boolean;
  separator: string;
  level?: number;
  allowGroupSelection?: boolean;
}

interface GroupedOption {
  type: 'group';
  id: string;
  label: string;
  items: Select[];
}

interface FlatOption {
  type: 'option';
  option: Select;
}

interface SelectSearchProps<T extends string | number> {
  options?: Select[];
  value?: T | T[];
  onChange: (value: T | T[] | null) => void;
  placeholder?: string;
  multiple?: boolean;
  returnType?: 'string' | 'number';
  modal?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: boolean;
  showSelectAll?: boolean;
  className?: string;
  group?: GroupConfig;
}

export function SelectSearch<T extends string | number>({
  options = [],
  value,
  onChange,
  placeholder = 'Выберите...',
  multiple = false,
  returnType = 'string',
  modal = false,
  isLoading = false,
  isError = false,
  errorMessage = false,
  showSelectAll = false,
  className,
  group,
}: SelectSearchProps<T>) {
  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const [expandedGroups, setExpandedGroups] = React.useState<Set<string>>(new Set());
  const [allExpanded, setAllExpanded] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  const normalizedOptions = React.useMemo(
    () => options?.filter((o) => o?.label && o?.value !== undefined) || [],
    [options]
  );

  const groupedStructure = React.useMemo(() => {
    if (!group?.enabled) {
      return normalizedOptions.map((option): FlatOption => ({ type: 'option', option }));
    }

    const groups = new Map<string, Select[]>();
    const ungrouped: Select[] = [];

    normalizedOptions.forEach((option) => {
      if (!option.prefix) {
        ungrouped.push(option);
        return;
      }

      const prefixParts = option.prefix.split(group.separator);
      const targetLevel = group.level || 1;
      const groupKey = prefixParts
        .slice(0, Math.min(targetLevel, prefixParts.length))
        .join(group.separator);

      if (!groups.has(groupKey)) {
        groups.set(groupKey, []);
      }
      groups.get(groupKey)!.push(option);
    });

    const result: (GroupedOption | FlatOption)[] = [];

    ungrouped.forEach((option) => {
      result.push({ type: 'option', option });
    });

    groups.forEach((items, groupKey) => {
      result.push({
        type: 'group',
        id: groupKey,
        label: groupKey,
        items,
      });
    });

    return result;
  }, [normalizedOptions, group]);

  const filteredStructure = React.useMemo(() => {
    if (!searchValue.trim()) {
      return groupedStructure;
    }

    const searchLower = searchValue.toLowerCase().trim();
    const result: (GroupedOption | FlatOption)[] = [];

    groupedStructure.forEach((item) => {
      if (item.type === 'option') {
        const option = (item as FlatOption).option;
        if (String(option.label).toLowerCase().includes(searchLower)) {
          result.push(item);
        }
      } else if (item.type === 'group') {
        const groupItem = item as GroupedOption;
        const matchingItems = groupItem.items.filter((option) =>
          String(option.label).toLowerCase().includes(searchLower)
        );

        if (matchingItems.length > 0) {
          result.push({
            ...groupItem,
            items: matchingItems,
          });
        }
      }
    });

    return result;
  }, [groupedStructure, searchValue]);

  const selectedValues = React.useMemo(() => {
    if (!value || (Array.isArray(value) && value.length === 0)) return [];
    return multiple && Array.isArray(value) ? value.map(String) : [String(value)];
  }, [value, multiple]);

  const selectedLabels = React.useMemo(
    () =>
      normalizedOptions
        .filter((option) => selectedValues.includes(String(option.value)))
        .map((option) => option.label),
    [normalizedOptions, selectedValues]
  );

  const displayValue = React.useMemo(() => {
    if (selectedLabels.length === 0) return placeholder;

    if (multiple) {
      if (selectedLabels.length > 2) {
        return `Выбрано ${selectedLabels.length} из ${normalizedOptions.length}`;
      }
      return selectedLabels.join(', ');
    }

    return selectedLabels[0];
  }, [selectedLabels, placeholder, multiple, normalizedOptions.length]);

  const hasSelection = selectedValues.length > 0;

  const handleSelect = React.useCallback(
    (optionValue: string) => {
      const option = normalizedOptions.find((o) => String(o.value) === optionValue);
      if (!option) return;

      const castValue = (val: string) =>
        returnType === 'number' ? (Number(val) as T) : (val as T);

      if (multiple) {
        const currentValues = Array.isArray(value) ? value : [];
        const isSelected = selectedValues.includes(optionValue);

        const newValues = isSelected
          ? currentValues.filter((v) => String(v) !== optionValue)
          : [...currentValues, castValue(optionValue)];

        onChange(newValues as T[]);
        if (!group?.enabled) {
          setOpen(false);
        }
      } else {
        onChange(castValue(optionValue));
        setOpen(false);
      }
    },
    [normalizedOptions, returnType, multiple, value, selectedValues, onChange, group?.enabled]
  );

  const handleSelectAll = React.useCallback(() => {
    if (!multiple) return;

    const allSelected = selectedValues.length === normalizedOptions.length;
    const newValues = allSelected
      ? []
      : (normalizedOptions.map((o) =>
          returnType === 'number' ? Number(o.value) : String(o.value)
        ) as T[]);

    onChange(newValues);
  }, [multiple, selectedValues.length, normalizedOptions, returnType, onChange]);

  const handleClear = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      onChange(null);
    },
    [onChange]
  );

  const handleToggleGroup = React.useCallback((groupId: string) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  }, []);

  const handleToggleAllGroups = React.useCallback(() => {
    if (allExpanded) {
      setExpandedGroups(new Set());
      setAllExpanded(false);
    } else {
      const allGroupIds = groupedStructure
        .filter((item) => item.type === 'group')
        .map((item) => (item as GroupedOption).id);
      setExpandedGroups(new Set(allGroupIds));
      setAllExpanded(true);
    }
  }, [allExpanded, groupedStructure]);

  const getGroupStatus = React.useCallback(
    (groupItem: GroupedOption) => {
      if (!multiple) return 'none';

      const groupValues = groupItem.items.map((option) => String(option.value));
      const currentValues = Array.isArray(value) ? value.map(String) : [];
      const selectedInGroup = groupValues.filter((val) => currentValues.includes(val));

      if (selectedInGroup.length === 0) return 'none';
      if (selectedInGroup.length === groupValues.length) return 'all';
      return 'partial';
    },
    [multiple, value]
  );

  const handleSelectGroup = React.useCallback(
    (groupId: string) => {
      if (!multiple || !group?.allowGroupSelection) return;

      const groupItem = groupedStructure.find(
        (item) => item.type === 'group' && (item as GroupedOption).id === groupId
      ) as GroupedOption | undefined;

      if (!groupItem) return;

      const groupValues = groupItem.items.map((option) => String(option.value));
      const currentValues = Array.isArray(value) ? value.map(String) : [];

      const allGroupSelected = groupValues.every((val) => currentValues.includes(val));

      const castValue = (val: string) =>
        returnType === 'number' ? (Number(val) as T) : (val as T);

      if (allGroupSelected) {
        const newValues = currentValues
          .filter((val) => !groupValues.includes(val))
          .map((val) => castValue(val));
        onChange(newValues as T[]);
      } else {
        const newValues = [...new Set([...currentValues, ...groupValues])].map((val) =>
          castValue(val)
        );
        onChange(newValues as T[]);
      }
    },
    [multiple, group?.allowGroupSelection, value, returnType, onChange, groupedStructure]
  );

  React.useEffect(() => {
    if (searchValue && group?.enabled) {
      const allGroupIds = groupedStructure
        .filter((item) => item.type === 'group')
        .map((item) => (item as GroupedOption).id);
      setExpandedGroups(new Set(allGroupIds));
    } else if (!searchValue && group?.enabled) {
      setExpandedGroups(new Set());
      setAllExpanded(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue, group?.enabled]);

  if (isError) {
    return (
      <Button
        variant="outline"
        disabled
        className={cn(
          'h-9 w-full justify-between px-3 font-normal',
          'border-destructive text-destructive',
          className
        )}
      >
        {placeholder}
        <ChevronDown className="h-4 w-4 opacity-50" />
      </Button>
    );
  }

  return (
    <div className="relative w-full min-w-0">
      <Popover open={open} onOpenChange={setOpen} modal={modal}>
        <PopoverTrigger asChild>
          <Button
            ref={triggerRef}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            onPointerDown={(e) => {
              const target = e.target as HTMLElement;
              if (target.closest('[aria-label="Очистить"]')) {
                e.preventDefault();
                return;
              }
            }}
            className={cn(
              'h-9 w-full justify-start px-3 font-normal pr-[6rem] min-w-0',
              'hover:bg-transparent hover:dark:bg-input/30',
              errorMessage && 'border-destructive focus-visible:ring-destructive/20',
              className
            )}
          >
            <span
              className={cn(
                'truncate text-left block min-w-0',
                hasSelection ? 'text-foreground' : 'text-muted-foreground'
              )}
              style={{ maxWidth: 'calc(100% - 10px)' }}
            >
              {displayValue}
            </span>
          </Button>
        </PopoverTrigger>

        <div className="absolute top-1/2 right-3 flex items-center gap-2 -translate-y-1/2 z-10 pointer-events-none">
          {hasSelection && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-6 px-2 font-normal text-xs pointer-events-auto"
              onClick={handleClear}
              aria-label="Очистить"
            >
              <span className="font-normal">Очистить</span>
              <X className="h-3 w-3 ml-1" />
            </Button>
          )}
          <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
        </div>

        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
          onInteractOutside={(e) => {
            if (
              triggerRef.current &&
              e.target instanceof Node &&
              triggerRef.current.contains(e.target)
            ) {
              e.preventDefault();
            }
          }}
        >
          <Command shouldFilter={false}>
            {group?.enabled ? (
              <div className="relative">
                <CommandInput
                  placeholder="Поиск..."
                  value={searchValue}
                  onValueChange={setSearchValue}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 h-6 w-6 p-0 -translate-y-1/2"
                  onClick={handleToggleAllGroups}
                  aria-label={allExpanded ? 'Свернуть все группы' : 'Раскрыть все группы'}
                >
                  {allExpanded ? <Minimize2 className="h-3 w-3" /> : <Expand className="h-3 w-3" />}
                </Button>
              </div>
            ) : (
              <CommandInput
                placeholder="Поиск..."
                value={searchValue}
                onValueChange={setSearchValue}
              />
            )}
            <CommandEmpty>{isLoading ? 'Загрузка...' : 'Ничего не найдено'}</CommandEmpty>

            <CommandGroup className="max-h-64 overflow-auto">
              {showSelectAll && multiple && (
                <CommandItem onSelect={handleSelectAll} className="font-medium">
                  {selectedValues.length === normalizedOptions.length
                    ? 'Снять выбор со всех'
                    : 'Выбрать все'}
                </CommandItem>
              )}

              {group?.enabled
                ? filteredStructure.map((item) => {
                    if (item.type === 'option') {
                      const option = (item as FlatOption).option;
                      const isSelected = selectedValues.includes(String(option.value));
                      return (
                        <CommandItem
                          key={String(option.value)}
                          value={String(option.label)}
                          onSelect={() => handleSelect(String(option.value))}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span>{option.label}</span>
                            {multiple && isSelected && <Check className="h-4 w-4" />}
                          </div>
                        </CommandItem>
                      );
                    }

                    const groupItem = item as GroupedOption;
                    const isExpanded = expandedGroups.has(groupItem.id);
                    const groupStatus = getGroupStatus(groupItem);
                    const canSelectGroup = multiple && group?.allowGroupSelection;

                    return (
                      <React.Fragment key={groupItem.id}>
                        <CommandItem
                          value={`group-${groupItem.id}`}
                          onSelect={() => {
                            if (canSelectGroup) {
                              handleSelectGroup(groupItem.id);
                            } else {
                              handleToggleGroup(groupItem.id);
                            }
                          }}
                          className={cn(
                            'font-medium',
                            canSelectGroup
                              ? 'hover:bg-accent/50 cursor-pointer'
                              : 'hover:bg-muted/50'
                          )}
                        >
                          <div className="flex w-full items-center justify-between">
                            <div className="flex items-center gap-2">
                              {canSelectGroup && (
                                <div className="flex items-center justify-center w-4 h-4">
                                  {groupStatus === 'all' && <Check className="h-3 w-3" />}
                                  {groupStatus === 'partial' && <Minus className="h-3 w-3" />}
                                </div>
                              )}
                              <span
                                className={cn(
                                  'text-sm',
                                  canSelectGroup ? 'text-foreground' : 'text-muted-foreground'
                                )}
                              >
                                {groupItem.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {!canSelectGroup && (
                                <ChevronRight
                                  className={cn(
                                    'h-4 w-4 transition-transform',
                                    isExpanded && 'rotate-90'
                                  )}
                                />
                              )}
                              {canSelectGroup && (
                                <ChevronRight
                                  className={cn(
                                    'h-4 w-4 transition-transform opacity-50',
                                    isExpanded && 'rotate-90'
                                  )}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleGroup(groupItem.id);
                                  }}
                                />
                              )}
                            </div>
                          </div>
                        </CommandItem>

                        {isExpanded &&
                          groupItem.items.map((option) => {
                            const isSelected = selectedValues.includes(String(option.value));
                            return (
                              <CommandItem
                                key={String(option.value)}
                                value={String(option.label)}
                                onSelect={() => handleSelect(String(option.value))}
                                className="pl-6"
                              >
                                <div className="flex w-full items-center justify-between">
                                  <span>{option.label}</span>
                                  {multiple && isSelected && <Check className="h-4 w-4" />}
                                </div>
                              </CommandItem>
                            );
                          })}
                      </React.Fragment>
                    );
                  })
                : filteredStructure.map((item) => {
                    const option = (item as FlatOption).option;
                    const isSelected = selectedValues.includes(String(option.value));
                    return (
                      <CommandItem
                        key={String(option.value)}
                        value={String(option.label)}
                        onSelect={() => handleSelect(String(option.value))}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span>{option.label}</span>
                          {multiple && isSelected && <Check className="h-4 w-4" />}
                        </div>
                      </CommandItem>
                    );
                  })}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}