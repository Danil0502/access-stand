import { useState, useEffect } from 'react';

interface UsePopoverWidthParams {
  inputRef: React.RefObject<HTMLInputElement | null>;
  open: boolean;
}

interface UsePopoverWidthReturn {
  popoverWidth: number;
}

export function usePopoverWidth({ inputRef, open }: UsePopoverWidthParams): UsePopoverWidthReturn {
  const [popoverWidth, setPopoverWidth] = useState(0);

  useEffect(() => {
    if (inputRef.current) {
      setPopoverWidth(inputRef.current.clientWidth);
    }
  }, [open, inputRef]);

  return {
    popoverWidth,
  };
}
