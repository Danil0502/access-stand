"use client";

import { useCallback, useMemo, useRef, useState } from 'react';

type SelectedWithEmail = { email: string }[];

export function useDelegationNudge(opts: {
    currentUserEmail: string;
    storageKey?: string;
}) {
    const { currentUserEmail, storageKey = 'delegate_nudge_seen' } = opts;

    const [open, setOpen] = useState(false);
    const hasShownRef = useRef(false);
    const isSuppressed = useMemo(
        () => sessionStorage.getItem(storageKey) === '1',
        [storageKey]
    );

    const suppress = useCallback(() => {
        sessionStorage.setItem(storageKey, '1');
    }, [storageKey]);

    const maybeOpen = useCallback((selected: SelectedWithEmail) => {
        if (isSuppressed || hasShownRef.current) return;
        const self = currentUserEmail.trim().toLowerCase();
        const otherPicked = selected.some(
            (u) => u.email && u.email.trim().toLowerCase() !== self
        );
        if (otherPicked) {
            hasShownRef.current = true;
            setOpen(true);
        }
    }, [currentUserEmail, isSuppressed]);

    return { open, setOpen, maybeOpen, suppress };
}
