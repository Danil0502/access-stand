'use client';

import * as React from 'react';
import { Button } from '@/shared/ui/components/button';
import { useHotkey } from '@/shared/lib/use-hotkey';
import { useOsKeySymbol } from '@/shared/lib/use-os-key-symbol';
import { Mode, FeatureHeaderSearchDialog } from '@/features/general/header';
import { cn } from '@/shared/ui/utils';
import { Search } from 'lucide-react';
import { useSmallWindow } from '@/shared/ui/hooks/use-small-window';

export function FeatureSearchWrapper() {
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>('default');
  const isMobile = useSmallWindow();
  const sizeButton = isMobile ? 'icon' : 'sm';
  const { osKey, isMac } = useOsKeySymbol();

  useHotkey({
    hotkey: isMac ? ['meta', 'k'] : ['ctrl', 'k'],
    callback: () => setOpen(true),
  });

  return (
    <>
      <Button
        type="button"
        size={sizeButton}
        variant="ghost"
        onClick={() => {
          setMode('default');
          setOpen(true);
        }}
        className={cn(
          isMobile
            ? 'h-8 w-8 rounded-full'
            : 'lg:min-w-[220px] max-w-[320px] relative flex items-center justify-between gap-2 text-sm px-2 py-1.5 rounded-md hover:text-muted-foreground text-muted-foreground',
          'cursor-pointer font-normal border border-border bg-accent transition-colors'
        )}
      >
        {isMobile ? (
          <Search className="w-4 h-4" />
        ) : (
          <>
            <span className="truncate">Поиск...</span>
            <div className="hidden sm:flex gap-1 items-center">
              <kbd className="bg-background text-muted-foreground pointer-events-none flex h-5 items-center justify-center gap-1 rounded border px-1 font-sans text-[0.7rem] font-medium select-none">
                {osKey}
              </kbd>
              <kbd className="bg-background text-muted-foreground pointer-events-none flex h-5 items-center justify-center gap-1 rounded border px-1 font-sans text-[0.7rem] font-medium select-none aspect-square">
                K
              </kbd>
            </div>
          </>
        )}
      </Button>
      <FeatureHeaderSearchDialog
        open={open}
        onOpenChange={setOpen}
        mode={mode}
        onModeChange={setMode}
      />
    </>
  );
}
