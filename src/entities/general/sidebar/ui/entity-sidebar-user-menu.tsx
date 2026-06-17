'use client';

import { Button } from '@/shared/ui/components/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu';
import { cn } from '@/shared/ui/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';
import { useSmallWindow } from '@/shared/ui/hooks/use-small-window';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { FeatureDevtoolsButton } from '@/features/general/devtools/ui/feature-devtools-button';
import { useState } from 'react';
import { FeatureDevtoolsDialog } from '@/features/general/devtools/ui/feature-devtools-dialog';
import Link from 'next/link';
import { useHotkey } from '@/shared/lib/use-hotkey';
import * as React from 'react';
import { useOsKeySymbol } from '@/shared/lib/use-os-key-symbol';
import { useUser } from '@/shared/context/user-context';
import { Skeleton } from '@/shared/ui/components/skeleton';
import { NoAvatar } from '@/shared/ui/components/no-avatar';

export function EntitySidebarUserMenu() {
  const isMobile = useSmallWindow();
  const [devDialogOpen, setDevDialogOpen] = useState(false);

  const { osKey, isMac } = useOsKeySymbol();

  useHotkey({
    hotkey: isMac ? ['meta', 'b'] : ['ctrl', 'b'],
    callback: () => {
      // Проверяем наличие необходимых ролей перед открытием диалога
      const hasRequiredRole =
        user?.roles?.some((role) => role === 'access_admin' || role === 'access_okud') ?? false;

      const isDev = process.env.NODE_ENV === 'development';
      if (isDev || hasRequiredRole) {
        setDevDialogOpen(true);
      }
    },
  });

  const user = useUser();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className={cn(
              'hover:cursor-pointer flex items-center w-full justify-start h-11 rounded-xl',
              'font-normal button-sidebar footer bg-sky-100 hover:bg-sky-200 dark:bg-sky-800/10 dark:hover:bg-sky-900/20',
              'outline-none ring-0 focus-visible:outline-none focus-visible:ring-0',
              'data-[state=open]:bg-sky-200 data-[state=open]:dark:bg-sky-900/20'
            )}
          >
            <span className="w-6 h-6 flex items-center justify-center mr-1">
              <Avatar className="h-7 w-7">
                <AvatarImage src={NoAvatar} alt={user?.fullName || 'fullname не определен'} />
                <AvatarFallback>NA</AvatarFallback>
              </Avatar>
            </span>
            {user ? (
              <span className="truncate flex-1 text-left">{user.fullName}</span>
            ) : (
              <span>
                <Skeleton className="h-10" />
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className={isMobile ? 'w-56' : 'w-80'}
          align={isMobile ? 'center' : 'end'}
          side={isMobile ? 'top' : 'right'}
          sideOffset={6}
        >
          <DropdownMenuGroup>
            <Link href="/profile">
              <DropdownMenuItem className="flex-col items-start gap-1">
                <div className="flex items-center w-full">
                  Профиль
                  <DropdownMenuShortcut>{osKey} P</DropdownMenuShortcut>
                </div>
                <p className="text-xs text-muted-foreground">
                  Делегирования, управление просмотром, настройки оповещений и т.д.
                </p>
              </DropdownMenuItem>
            </Link>
            {/*<FeatureDevtoolsButton triggerDialog={() => setDevDialogOpen(true)} />*/}
          </DropdownMenuGroup>
          {/*<DropdownMenuSeparator />
          <DropdownMenuItem disabled>API</DropdownMenuItem>*/}
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            Выход
            <DropdownMenuShortcut>{osKey} Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <FeatureDevtoolsDialog open={devDialogOpen} onOpenChange={setDevDialogOpen} />
    </>
  );
}
