import { UseQueryResult } from '@tanstack/react-query';

export type ComboboxOption = {
  value: string | number;
  label: string;
};

export interface FormFieldContextValue<T = unknown> {
  value?: T;
  onChange?: (value: T) => void;
}

export type ComboboxValueType = 'string' | 'string[]' | 'number' | 'number[]';

export interface ComboboxProps {
  queryHook: () => UseQueryResult<unknown[], unknown>;
  value: unknown;
  onChange: (value: unknown) => void;
  type?: ComboboxValueType;
  modal?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  valuePath?: string;
  labelPath?: string;
  className?: string;
  sidePopOver?: 'top' | 'bottom';
}
