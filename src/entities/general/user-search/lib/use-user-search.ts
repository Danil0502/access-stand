import { useState, useRef, useEffect } from 'react';
import type { UnifiedUser, UserSearchProps } from '../model/types';
import { useDebounce } from '@/shared/ui/hooks/use-debounce';

type UseUserSearchParams<TParams extends object, TValue> = Pick<
  UserSearchProps<TParams, TValue>,
  | 'useSearchHook'
  | 'params'
  | 'mode'
  | 'maxCount'
  | 'valueTransformer'
  | 'onChange'
  | 'resetTrigger'
  | 'initialSelected'
>;

interface UseUserSearchReturn {
  query: string;
  setQuery: (query: string) => void;
  isSearched: boolean;
  setIsSearched: (searched: boolean) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  selected: UnifiedUser[];
  results: UnifiedUser[];
  isLoading: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
  handleRemove: (id: number) => void;
  selectUser: (user: UnifiedUser) => void;
  shouldFetch: boolean;
}

export function useUserSearch<TParams extends object, TValue>({
  useSearchHook,
  params,
  mode = 'multiple',
  maxCount = 10,
  valueTransformer,
  onChange,
  resetTrigger = false,
  initialSelected,
}: UseUserSearchParams<TParams, TValue>): UseUserSearchReturn {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<UnifiedUser[]>([]);
  const [isSearched, setIsSearched] = useState(false);

  const debounceQuery = useDebounce(query, 300);
  const shouldFetch = isSearched && query.length > 0;

  const hookData = useSearchHook(
    shouldFetch ? ({ ...params, query: debounceQuery } as TParams) : ({} as TParams)
  );

  const results = hookData.data ?? [];

  const selectUser = (selectedUser: UnifiedUser) => {
    if (mode === 'single') {
      setSelected([selectedUser]);
    } else {
      setSelected((prev) => {
        const exists = prev.some((u) => u.id === selectedUser.id);
        if (exists) return prev;
        return [...prev, selectedUser].slice(0, maxCount);
      });
    }
    setQuery('');
    setIsSearched(false);
    setOpen(false);
  };

  const handleRemove = (id: number) => {
    setSelected((prev) => prev.filter((u) => u.id !== id));
  };

  const stableOnChangeRef = useRef(onChange);
  const stableTransformerRef = useRef(valueTransformer);

  useEffect(() => {
    stableOnChangeRef.current = onChange;
    stableTransformerRef.current = valueTransformer;
  }, [onChange, valueTransformer]);

  useEffect(() => {
    if (stableTransformerRef.current && stableOnChangeRef.current) {
      stableOnChangeRef.current(stableTransformerRef.current(selected));
    }
  }, [selected]);

  useEffect(() => {
    if (resetTrigger) {
      setSelected([]);
    }
  }, [resetTrigger]);

  useEffect(() => {
    if (initialSelected && initialSelected.length > 0 && selected.length === 0) {
      setSelected(initialSelected);
      setQuery('');
      setIsSearched(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSelected]);

  return {
    query,
    setQuery,
    isSearched,
    setIsSearched,

    open,
    setOpen,

    selected,

    results,
    isLoading: hookData.isLoading,

    inputRef,

    handleRemove,
    selectUser,

    shouldFetch,
  };
}
