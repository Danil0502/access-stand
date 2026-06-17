'use client';

import { ScrollArea } from '@/shared/ui/components/scroll-area';
import { Separator } from '@/shared/ui/components/separator';
import {
  EntitySidebarUserMenu,
  EntitySidebarLoading,
  EntityAlertDestructive,
  useGetSidebar,
} from '@/entities/general';
import { FeatureSidebarBlock } from '@/features/general';
import { useSmallWindow } from '@/shared/ui/hooks/use-small-window';
import { cn } from '@/shared/ui/utils';
import React from 'react';

type SidebarProps = {
  className?: string;
  isOpen?: boolean;
  onCloseAction?: () => void;
};

export const WidgetSidebarBlock = ({ className, isOpen, onCloseAction }: SidebarProps) => {
  const isMobile = useSmallWindow();
  const isVisible = isMobile ? isOpen : true;

  const { data, isLoading, isError, error } = useGetSidebar();

  return (
    <>
      {isMobile && isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={onCloseAction} />
      )}

      {isVisible && (
        <aside
          className={cn(
            'pt-4 bg-body z-50 transition-transform duration-300',
            isMobile
              ? 'pr-1 pl-3 fixed top-[60px] left-0 w-[280px] h-[calc(100dvh-60px)] shadow-lg'
              : 'hidden md:block sticky top-[60px] w-[260px] h-[calc(100dvh-60px)] flex-shrink-0',
            className
          )}
        >
          <div className="flex flex-col h-full relative">
            <ScrollArea className="flex-1 h-[calc(100%-80px)] pr-4">
              {isLoading && <EntitySidebarLoading />}

              {isError && <EntityAlertDestructive errorMessage={error?.message} />}

              {!isError &&
                data?.data.map((group, idx) => (
                  <div key={group.id}>
                    <FeatureSidebarBlock group={group} onCloseAction={onCloseAction} />
                    {idx !== data.data.length - 1 && <Separator className="bg-transparent my-2" />}
                  </div>
                ))}
            </ScrollArea>

            <div className="h-[80px] flex flex-col justify-end pb-4">
              <Separator className="mb-4" />
              <EntitySidebarUserMenu />
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
