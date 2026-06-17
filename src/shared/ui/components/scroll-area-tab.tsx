'use client'

import { ScrollArea, ScrollBar } from '@/shared/ui/components/scroll-area';
import { useHasHorizontalScroll } from '@/shared/ui/hooks/use-has-horizontal-scroll';
import { useRef } from 'react';
import { cn } from '@/shared/ui/utils';
import { useIsMobileUserAgent } from '@/shared/ui/hooks/use-is-mobile-userahent';

export const ScrollAreaTab = ({ children }: { children: React.ReactNode }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const hasScroll = useHasHorizontalScroll(viewportRef);
  const isMobile = useIsMobileUserAgent();

  return (
    <ScrollArea
      className={cn('w-full whitespace-nowrap transition-all', hasScroll && !isMobile && 'pb-3')}
      ref={viewportRef}
    >
      {children}
      <ScrollBar orientation="horizontal" hidden={isMobile && true} />
    </ScrollArea>
  );
};
