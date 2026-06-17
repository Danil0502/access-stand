import { useEffect, useState } from 'react';
import { isMobileUserAgent } from '../lib/is-mobile-user-ahent';

export function useIsMobileUserAgent(initialValue?: boolean) {
  const [isMobile, setIsMobile] = useState(initialValue ?? false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
      setIsMobile(isMobileUserAgent(userAgent));
    }
  }, []);

  return isMobile;
}
