import { useFloating, offset, flip, shift } from '@floating-ui/react-dom';
import React from 'react';
import { createPortal } from 'react-dom';

type FloatingPopoverProps = {
  anchorRef: React.RefObject<HTMLElement | null>;
  open: boolean;
  children: React.ReactNode;
  width?: number;
};

export function FloatingPopover({ anchorRef, open, children, width }: FloatingPopoverProps) {
  const { refs, floatingStyles } = useFloating({
    placement: 'bottom-start',
    middleware: [offset(2), flip(), shift()],
  });

  if (!open || !anchorRef.current) return null;

  refs.setReference(anchorRef.current);

  return createPortal(
    <div
      ref={refs.setFloating}
      style={{
        ...floatingStyles,
        width: width ?? anchorRef.current?.offsetWidth ?? 200,
        zIndex: 999,
      }}
      className="rounded border bg-popover shadow p-2"
    >
      {children}
    </div>,
    document.body
  );
}
