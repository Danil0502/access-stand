'use client';

import { SidebarGroup } from '@/entities/general';
import { Button } from '@/shared/ui/components/button';
import { cn } from '@/shared/ui/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type FeatureSidebarBlockProps = {
  group: SidebarGroup;
  onCloseAction?: () => void;
};

export const FeatureSidebarBlock = ({ group, onCloseAction }: FeatureSidebarBlockProps) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {group.id !== 1 && (
        <div className="pl-2 text-xs font-semibold text-muted-foreground mb-1 uppercase">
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
            onClick={onCloseAction}
            className={cn(
              'rounded-xl flex items-center w-full h-11 button-sidebar justify-start hover:cursor-pointer font-normal',
              isActive(item.href)
                ? 'shadow-xs bg-white dark:shadow-xs dark:bg-accent/50 hover:bg-white dark:hover:bg-accent/50'
                : 'hover:shadow-xs dark:shadow-xs hover:bg-white dark:hover:bg-accent/50'
            )}
          >
            <span className="flex items-center justify-center w-6 h-6 mr-1">
              <i
                className={cn(
                  item.icon || 'fa-regular fa-square',
                  'text-[18px]',
                  isActive(item.href) && 'text-red-600'
                )}
              />
            </span>
            <span className="contrast-200">{item.name}</span>
          </Button>
        </Link>
      ))}
    </>
  );
};
