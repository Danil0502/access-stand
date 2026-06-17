'use client';

import React, { useState } from 'react';
import { cn } from '@/shared/ui/utils';
import { QueryClientProvider } from '@/shared/providers/query-client-provider';
import { MockStoreInitializer } from '@/shared/providers/dev-panel-initializer';
import { Toaster } from '@/shared/ui/components/sonner';
import { WidgetAccessCardsHeader } from '@/widgets/general/header/ui/widget-access-cards-header';

export function AccessCardsLayoutClient({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QueryClientProvider>
      <MockStoreInitializer />
      <div className="min-h-screen flex flex-col">
        <WidgetAccessCardsHeader
          isOpen={sidebarOpen}
          onToggleAction={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="flex-1 relative">
          <div className="mx-auto max-w-[1280px] px-3">
            <main
              className={cn(
                'w-full py-4 ml-auto z-10 transition-all duration-300 h-[calc(100%-80px)]',
                sidebarOpen ? 'pointer-events-none md:pointer-events-auto' : ''
              )}
            >
              {children}
            </main>
          </div>
        </div>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
