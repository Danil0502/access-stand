export function shouldShowSearchUI(
  mode: 'single' | 'multiple',
  selectedLength: number,
  maxCount: number
): boolean {
  return (mode === 'multiple' && selectedLength < maxCount) || selectedLength === 0;
}

export function createKeyDownHandler(
  open: boolean,
  setOpen: (open: boolean) => void,
  setIsSearched: (searched: boolean) => void
) {
  return (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!open) setOpen(true);
      setIsSearched(true);
    }
  };
}

export function createSearchButtonClickHandler(
  open: boolean,
  setOpen: (open: boolean) => void,
  setIsSearched: (searched: boolean) => void,
  setQuery: (query: string) => void
) {
  return () => {
    if (open) {
      setOpen(false);
      setIsSearched(false);
      setQuery('');
    } else {
      setOpen(true);
      setIsSearched(true);
    }
  };
}

export function getSearchButtonText(
  isSearched: boolean,
  textClear?: string,
  textSearch?: string
): string {
  return isSearched ? textClear || 'Очистить' : textSearch || 'Поиск';
}

export function getSearchButtonAriaLabel(isSearched: boolean): string {
  return isSearched ? 'Очистить' : 'Поиск';
}
