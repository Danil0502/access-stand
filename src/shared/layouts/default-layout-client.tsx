'use client';

import React, { useState } from 'react';
import { WidgetSidebarBlock } from '@/widgets/general/sidebar/ui/widget-sidebar-block';
import { WidgetDefaultHeader } from '@/widgets/general/header/ui/widget-default-header';
import { cn } from '@/shared/ui/utils';
import { QueryClientProvider } from '@/shared/providers/query-client-provider';
import { MockStoreInitializer } from '@/shared/providers/dev-panel-initializer';
import { WidgetBreadcrumb } from '@/widgets/general/breadcrumb/ui/widget-breadcrumb';
import { Toaster } from '@/shared/ui/components/sonner';
import { useBreadcrumbsData } from '@/entities/general';

export function DefaultLayoutClient({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { hasBreadcrumbs } = useBreadcrumbsData();

  return (
    <QueryClientProvider>
      <MockStoreInitializer />
      <div className="min-h-screen flex flex-col">
        <WidgetDefaultHeader
          isOpen={sidebarOpen}
          onToggleAction={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="flex-1 relative">
          <div className="mx-auto max-w-[1280px] px-3 flex relative">
            <WidgetSidebarBlock isOpen={sidebarOpen} onCloseAction={() => setSidebarOpen(false)} />

            {sidebarOpen && (
              <div
                className="fixed inset-0 top-[60px] z-30 bg-foreground/50 dark:bg-foreground/20 backdrop-blur-sm md:hidden"
                onClick={() => setSidebarOpen(false)}
              />
            )}

            <main
              className={cn(
                'max-w-[840px] w-full py-4 ml-auto z-10 transition-all duration-300 h-[calc(100%-80px)]',
                sidebarOpen ? 'pointer-events-none md:pointer-events-auto' : ''
              )}
            >
              {hasBreadcrumbs && (
                <div className="mb-3">
                  <WidgetBreadcrumb />
                </div>
              )}
              {children}
            </main>
          </div>
        </div>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
