import { Button } from '@/shared/ui/components/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu';
import { EntitySidebarLoading, EntityAlertDestructive, useGetSidebar } from '@/entities/general';
import { ScrollArea } from '@/shared/ui/components/scroll-area';
import React from 'react';
import { MenuIcon, X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/shared/ui/utils';
type HeaderProps = {
  onToggleAction: () => void;
  isOpen?: boolean;
};

export function WidgetSidebarDropdown({ onToggleAction, isOpen = false }: HeaderProps) {
  const { data, isLoading, isError, error } = useGetSidebar();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleAction}
          className="text-white hover:text-red-600"
        >
          {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <ScrollArea className="flex-1">
          {isLoading && <EntitySidebarLoading />}

          {isError && <EntityAlertDestructive errorMessage={error?.message} />}

          {data?.data.map((group) => (
            <div key={group.id}>
              <>
                {group.id !== 1 && (
                  <div className="pt-4 pl-2 text-xs font-semibold text-muted-foreground mb-1 uppercase">
                    {group.name}
                  </div>
                )}

                {group.items.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={cn('block', idx !== group.items.length - 1 && 'mb-1')}
                  >
                    <Button
                      variant="ghost"
                      className={cn(
                        'rounded-lg flex items-center w-full h-10 button-sidebar justify-start hover:cursor-pointer font-normal'
                      )}
                    >
                      <span className="flex items-center justify-center w-6 h-6 mr-1">
                        <i className={cn(item.icon || 'fa-regular fa-square', 'text-[18px]')} />
                      </span>
                      <span className="contrast-200">{item.name}</span>
                    </Button>
                  </Link>
                ))}
              </>
            </div>
          ))}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
