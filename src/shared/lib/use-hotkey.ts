'use client';

import { useEffect, useMemo } from 'react';

type Key = string;
type Hotkey = Key[];

interface UseHotkeyOptions {
  hotkey: Hotkey;
  callback: () => void;
  enabled?: boolean;
}

export function useHotkey({ hotkey, callback, enabled = true }: UseHotkeyOptions) {
  const hotkeySignature = useMemo(
    () =>
      hotkey
        .map((k) => k.toLowerCase())
        .sort()
        .join('+'),
    [hotkey]
  );

  useEffect(() => {
    if (!enabled) return;

    const keySet = new Set(hotkey.map((k) => k.toLowerCase()));

    const handler = (e: KeyboardEvent) => {
      const pressedKeys = new Set<string>();
      if (e.ctrlKey) pressedKeys.add('ctrl');
      if (e.metaKey) pressedKeys.add('meta');
      if (e.altKey) pressedKeys.add('alt');
      if (e.shiftKey) pressedKeys.add('shift');
      if (e.key) pressedKeys.add(e.key.toLowerCase());

      const match = [...keySet].every((k) => pressedKeys.has(k));
      if (match) {
        e.preventDefault();
        callback();
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [hotkeySignature, callback, enabled, hotkey]);
}
