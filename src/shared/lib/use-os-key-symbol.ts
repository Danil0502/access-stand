'use client';

import { useEffect, useState } from 'react';

export function useOsKeySymbol() {
  const [osKey, setOsKey] = useState<'⌘' | 'Ctrl'>('Ctrl');
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    const detectIsMac = () => {
      const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
      const platform = nav.userAgentData?.platform;

      if (platform) {
        return platform.toLowerCase().includes('mac');
      }

      return navigator.userAgent.toLowerCase().includes('mac');
    };

    const mac = detectIsMac();
    setIsMac(mac);
    setOsKey(mac ? '⌘' : 'Ctrl');
  }, []);

  return { osKey, isMac };
}
