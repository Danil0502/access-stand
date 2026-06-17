import { useEffect, useState } from 'react';

export function useHasHorizontalScroll(ref: React.RefObject<HTMLElement | null>) {
  const [hasScroll, setHasScroll] = useState(false);

  useEffect(() => {
    const scrollArea = ref.current;
    if (!scrollArea) return;

    const viewport = scrollArea.querySelector('[data-radix-scroll-area-viewport]');
    if (!(viewport instanceof HTMLElement)) return;

    const checkScroll = () => {
      setHasScroll(viewport.scrollWidth > viewport.clientWidth);
    };

    checkScroll();

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(viewport);

    return () => resizeObserver.disconnect();
  }, [ref]);

  return hasScroll;
}
