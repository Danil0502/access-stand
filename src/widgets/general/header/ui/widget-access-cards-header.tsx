'use client';

import { Button } from '@/shared/ui/components/button';
import { FeatureHeaderModeToggle } from '@/features/general/header/ui/feature-header-mode-toggle';
import Logo from '@/shared/ui/image/logo';
import Link from 'next/link';
import { WidgetSidebarDropdown } from '@/widgets/general/sidebar/ui/widget-sidebar-dropdown';
import { FeatureSearchWrapper } from '@/features/general/header/ui/feature-header-search';

type HeaderProps = {
  onToggleAction: () => void;
  isOpen?: boolean;
};

export function WidgetAccessCardsHeader({ onToggleAction, isOpen = false }: HeaderProps) {
  return (
    <header className="bg-[var(--color-alfastrah)] sticky top-0 z-50 h-[60px]">
      <div className="mx-auto max-w-[1280px] h-full px-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link href="/">
            <Button
              variant="ghost"
              asChild
              className="hover:cursor-pointer p-0 h-10 w-10 flex-shrink-0 text-white hover:text-red-600"
            >
              <Logo size={40} />
            </Button>
          </Link>
          <WidgetSidebarDropdown onToggleAction={onToggleAction} isOpen={isOpen} />
          <Button
            variant={'outline'}
            className={'cursor-pointer'}
            onClick={() => window.history.back()}
          >
            Назад
          </Button>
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
