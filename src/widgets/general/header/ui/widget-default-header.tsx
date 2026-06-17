'use client';

import { Button } from '@/shared/ui/components/button';
import { FeatureHeaderModeToggle } from '@/features/general/header/ui/feature-header-mode-toggle';
import Logo from '@/shared/ui/image/logo';
import { useSmallWindow } from '@/shared/ui/hooks/use-small-window';
import { MenuIcon, X } from 'lucide-react';
import Link from 'next/link';
import { FeatureSearchWrapper } from '@/features/general/header/ui/feature-header-search';

type HeaderProps = {
  onToggleAction: () => void;
  isOpen?: boolean;
};

export function WidgetDefaultHeader({ onToggleAction, isOpen }: HeaderProps) {
  const isMobile = useSmallWindow();

  return (
    <header className="bg-[var(--color-alfastrah)] sticky top-0 z-50 h-[60px]">
      <div className="mx-auto max-w-[1280px] h-full px-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleAction}
              className="text-white hover:text-red-600"
            >
              {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </Button>
          )}

          <Link href="/">
            <Button
              variant="ghost"
              asChild
              className="hover:cursor-pointer p-0 h-10 w-10 flex-shrink-0 text-white hover:text-red-600"
            >
              <Logo size={40} />
            </Button>
          </Link>
        </div>

        <div className="flex-1 flex justify-center"></div>

        <div className="flex items-center gap-2">
          <FeatureSearchWrapper />
          <FeatureHeaderModeToggle />
        </div>
      </div>
    </header>
  );
}
