'use client';
import React, { useState } from 'react';
import { Input } from '@/shared/ui/components/input';
import { Button } from '@/shared/ui/components/button';
import { Badge } from '@/shared/ui/components/badge';

export default function NumberChipsInput({
                                             value,
                                             onChange,
                                             placeholder = 'ID роли (число)',
                                             disabled,
                                         }: {
    value: number[];
    onChange: (next: number[]) => void;
    placeholder?: string;
    disabled?: boolean;
}) {
    const [draft, setDraft] = useState('');

    const push = () => {
        const num = Number(draft);
        if (Number.isInteger(num) && num > 0) {
            const set = new Set(value);
            set.add(num);
            onChange(Array.from(set));
            setDraft('');
        }
    };
    const remove = (i: number) => {
        const next = [...value];
        next.splice(i, 1);
        onChange(next);
    };

    return (
        <div className="grid gap-2">
            {value.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {value.map((n, i) => (
                        <Badge key={`${n}-${i}`} variant="secondary" className="flex items-center gap-2">
                            {n}
                            <button type="button" onClick={() => remove(i)} className="opacity-70 hover:opacity-100">×</button>
                        </Badge>
                    ))}
                </div>
            )}
            <div className="flex gap-2">
                <Input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={placeholder}
                    disabled={disabled}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') { e.preventDefault(); push(); }
                    }}
                />
                <Button type="button" onClick={push} disabled={!draft.trim()}>Добавить</Button>
            </div>
        </div>
    );
}
