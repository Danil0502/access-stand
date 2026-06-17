'use client';

import * as React from 'react';
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandItem,
  CommandEmpty,
  CommandGroup,
} from '@/shared/ui/components/command';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/shared/ui/components/select';
import { Mode, SearchHeader } from '@/features/general/header/model/types';
import { cn } from '@/shared/ui/utils';
import {
  FeatureTasksApprovalsSearch,
  FeatureTasksUsersSearch,
} from '@/features/tasks';
import { useHasRoleClient } from '@/shared/lib';
import { useGetTemplates } from '@/entities/templates';
import Link from 'next/link';
import { Skeleton } from '@/shared/ui/components/skeleton';
import { EntityAlertDestructive } from '@/entities/general';

export function FeatureHeaderSearchDialog({
  open,
  onOpenChange,
  mode,
  onModeChange,
}: SearchHeader) {
  const checkAdminRoles = useHasRoleClient(['access_admin', 'access_okud']);
  const {
    data: dataTemplates,
    isLoading: isLoadingTemplates,
    isError: isErrorTemplates,
    error: errorTemplates,
  } = useGetTemplates();
  return (
    <>
      <CommandDialog open={open} onOpenChange={onOpenChange}>
        <div className="relative">
          <CommandInput placeholder="Поиск…" disabled={mode !== 'default'} className="pr-44" />

          <div className="absolute inset-y-0 right-10 flex items-center">
            <Select value={mode} onValueChange={(v) => onModeChange(v as Mode)}>
              <SelectTrigger
                aria-label="Режим поиска"
                className={cn(
                  'h-8 max-w-[15rem] w-auto',
                  'flex items-center justify-between gap-1',
                  'truncate px-2 text-xs',
                  'rounded-md border hover:bg-muted',
                  'cursor-pointer transition-colors',
                  'focus:outline-none'
                )}
              >
                <SelectValue placeholder="Режим" className="truncate" />
              </SelectTrigger>

              <SelectContent
                position="popper"
                side="bottom"
                align="end"
                sideOffset={6}
                className="min-w-[14rem] max-w-[min(80vw,20rem)]"
              >
                <SelectItem value="default">Поиск по шаблонам</SelectItem>
                <SelectItem value="task">Поиск по моим заявкам</SelectItem>
                <SelectItem value="approvals">Поиск по согласованиям</SelectItem>
                {checkAdminRoles && <SelectItem value="all-task">Поиск по всем заявкам</SelectItem>}
              </SelectContent>
            </Select>
          </div>
        </div>

        {mode === 'default' && (
          <CommandList>
            <CommandEmpty>Ничего не найдено</CommandEmpty>
            <CommandGroup heading="Список">
              {dataTemplates?.data.map((item) => (
                <Link href={item.link} key={item.id}>
                  <CommandItem>{item.description}</CommandItem>
                </Link>
              ))}
              {isLoadingTemplates && <Skeleton className="h-20" />}
              {isErrorTemplates && (
                <EntityAlertDestructive errorMessage={errorTemplates?.message} />
              )}
            </CommandGroup>
          </CommandList>
        )}
        {mode === 'task' && (
          <div className="p-4 text-sm text-muted-foreground">
            <FeatureTasksUsersSearch onClose={() => onOpenChange(false)} />
          </div>
        )}
        {mode === 'approvals' && (
          <div className="p-4 text-sm text-muted-foreground">
            <FeatureTasksApprovalsSearch onClose={() => onOpenChange(false)} />
          </div>
        )}
      </CommandDialog>
    </>
  );
}
