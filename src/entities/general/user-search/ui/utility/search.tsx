'use client';

import React from 'react';
import { Input } from '@/shared/ui/components/input';
import { Skeleton } from '@/shared/ui/components/skeleton';
import { UserSearchProps } from '../../model/types';
import { SelectedUserList } from './default/selected-user-list';
import { Button } from '@/shared/ui/components/button';
import { MailsIcon, SearchIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/components/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';
import { Badge } from '@/shared/ui/components/badge';
import { ManagerWarningDialog } from './default/modal-manager';
import { useUserSearch } from '../../lib/use-user-search';
import { useManagerWarning } from '../../lib/use-manager-warning';
import { usePopoverWidth } from '../../lib/use-popover-width';
import {
  shouldShowSearchUI,
  createKeyDownHandler,
  createSearchButtonClickHandler,
  getSearchButtonText,
  getSearchButtonAriaLabel
} from '../../lib/search-utils';

export function Search<TParams extends object, TValue>({
  error,
  useSearchHook,
  params,
  mode = 'multiple',
  maxCount = 10,
  valueTransformer,
  onChange,
  renderSelectedUser,
  buttonSearch,
  textSearch,
  placeholder = 'Введите ФИО, email или логин',
  textClear,
  modal = false,
  resetTrigger = false,
  initialSelected,
  withPosition = true,
  checkManager = true,
}: UserSearchProps<TParams, TValue>) {
  // Основная логика поиска и управления пользователями
  const searchState = useUserSearch({
    useSearchHook,
    params,
    mode,
    maxCount,
    valueTransformer,
    onChange,
    resetTrigger,
    initialSelected
  });

  // Управление шириной popover
  const { popoverWidth } = usePopoverWidth({
    inputRef: searchState.inputRef,
    open: searchState.open
  });

  // Логика предупреждения о manager
  const managerWarning = useManagerWarning({
    checkManager,
    onUserSelect: searchState.selectUser
  });

  // Обработчики событий
  const handleKeyDown = createKeyDownHandler(
    searchState.open,
    searchState.setOpen,
    searchState.setIsSearched
  );

  const handleSearchButtonClick = createSearchButtonClickHandler(
    searchState.open,
    searchState.setOpen,
    searchState.setIsSearched,
    searchState.setQuery
  );

  return (
    <div className="space-y-2">
      {shouldShowSearchUI(mode, searchState.selected.length, maxCount) ? (
        <Popover open={searchState.open} onOpenChange={searchState.setOpen} modal={modal}>
          <div className="relative w-full">
            <Input
              value={searchState.query}
              onChange={(e) => searchState.setQuery(e.target.value)}
              placeholder={placeholder}
              aria-invalid={error}
              className="w-full"
              ref={searchState.inputRef}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />

            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className={`dark:hover:bg-input font-normal absolute top-1/2 right-2 size-6.5 -translate-y-1/2 ${
                  buttonSearch ? 'w-auto' : ''
                }`}
                onClick={handleSearchButtonClick}
              >
                {buttonSearch && (
                  <span className="font-normal text-xs">
                    {getSearchButtonText(searchState.isSearched, textClear, textSearch)}
                  </span>
                )}
                <SearchIcon className="size-3.5" />
                <span className="sr-only">
                  {getSearchButtonAriaLabel(searchState.isSearched)}
                </span>
              </Button>
            </PopoverTrigger>
          </div>

          <PopoverContent
            side="bottom"
            align="end"
            style={{ width: popoverWidth }}
            sideOffset={8}
            alignOffset={-6}
            className="p-2 text-sm"
          >
            {searchState.isLoading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-6 w-full rounded" />
                ))}
              </div>
            ) : (
              searchState.query.length > 0 && (
                <div className="space-y-2 max-h-60 overflow-auto">
                  {searchState.results.length === 0 ? (
                    <div className="text-muted-foreground px-2 py-1 text-sm">Ничего не найдено</div>
                  ) : (
                    searchState.results.map((user) => (
                      <div
                        key={user.id}
                        className="cursor-pointer hover:bg-muted px-3 py-1.5 rounded-lg w-full"
                        onClick={() => managerWarning.handleUserSelect(user)}
                      >
                        <div className="flex items-center gap-2 min-w-0 w-full">
                          <Avatar className="h-7 w-7 flex-shrink-0">
                            <AvatarImage src={user.photo} alt={user.fullname} />
                            <AvatarFallback>
                              {user.fullname
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="truncate flex-1">{user.fullname}</span>
                          <div className="truncate items-center flex flex-1">
                            <MailsIcon className="size-5 flex-shrink-0" />
                            <span className="ms-2">{user.email}</span>
                          </div>
                          {withPosition && (
                            <span className="flex-1 flex min-w-0">
                              <Badge
                                variant="secondary"
                                className="min-w-0 max-w-3/3 px-2 py-1 flex items-center truncate"
                              >
                                <span className="truncate">{user.position}</span>
                              </Badge>
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )
            )}
          </PopoverContent>
        </Popover>
      ) : null}

      {searchState.selected.length > 0 && (
        <SelectedUserList
          users={searchState.selected}
          onRemove={searchState.handleRemove}
          renderUser={renderSelectedUser}
        />
      )}

      <ManagerWarningDialog
        open={managerWarning.showManagerWarning}
        onOpenChange={managerWarning.setShowManagerWarning}
        onConfirm={managerWarning.handleConfirmSelection}
        onCancel={managerWarning.handleCancelSelection}
      />
    </div>
  );
}
