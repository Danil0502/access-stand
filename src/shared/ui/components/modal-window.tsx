'use client';

import * as React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/shared/ui/components/dialog';
import { Button } from '@/shared/ui/components/button';
import { Input } from '@/shared/ui/components/input';
import { Textarea } from '@/shared/ui/components/textarea';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/shared/ui/components/select';
import { Checkbox } from '@/shared/ui/components/checkbox';
import { toast } from 'sonner';

// Типы
type DelegateModalVariant = 'default' | 'nplus1';

type Props = {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    variant: DelegateModalVariant;
    templateId: string;
    subjectUserId?: string;
    subjectUserName?: string;
    currentUserIsManager: boolean;
    directManagerId?: string | null;
    onSendLink: (toUserId: string, templateId: string, note?: string) => Promise<void>;
    onSendToNManager?: (managerId: string, templateId: string, note?: string) => Promise<void>;
    onContinue: (reason: { code: string; comment?: string }) => void;
};

export function DelegateInfoModal({
                                      open, onOpenChange, variant,
                                      templateId, subjectUserId, subjectUserName,
                                      currentUserIsManager, directManagerId,
                                      onSendLink, onSendToNManager, onContinue,
                                  }: Props) {
    const [dontShow, setDontShow] = React.useState(false);
    const [shareTarget, setShareTarget] = React.useState(subjectUserId ?? '');
    const [note, setNote] = React.useState('');
    const [reason, setReason] = React.useState<string>('');
    const [reasonComment, setReasonComment] = React.useState('');

    React.useEffect(() => {
        if (open) {
            setShareTarget(subjectUserId ?? '');
            setNote('');
            setReason('');
            setReasonComment('');
            setDontShow(false);
        }
    }, [open, subjectUserId]);

    const handleSendLink = async () => {
        if (!shareTarget) {
            toast.error('Выберите сотрудника');
            return;
        }
        await onSendLink(shareTarget, templateId, note || undefined);
        toast.success('Ссылка отправлена сотруднику');
        rememberChoice();
        onOpenChange(false);
    };

    const handleSendToN = async () => {
        if (!directManagerId || !onSendToNManager) return;
        await onSendToNManager(directManagerId, templateId, note || undefined);
        toast.success('Ссылка отправлена непосредственному руководителю');
        rememberChoice();
        onOpenChange(false);
    };

    const handleContinue = () => {
        if (!reason) {
            toast.error('Укажите причину');
            return;
        }
        if (reason === 'other' && !reasonComment.trim()) {
            toast.error('Добавьте комментарий');
            return;
        }
        rememberChoice();
        onContinue({ code: reason, comment: reasonComment || undefined });
        onOpenChange(false);
    };

    const rememberChoice = () => {
        if (dontShow) {
            const until = Date.now() + 30 * 24 * 60 * 60 * 1000;
            localStorage.setItem('delegate_modal_suppressed_until', String(until));
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-xl">
                <DialogHeader>
                    <DialogTitle>
                        {variant === 'nplus1'
                            ? `Вы руководитель N+1 для ${subjectUserName ?? 'сотрудника'}`
                            : 'Не оформляйте за сотрудников — просто согласуйте'}
                    </DialogTitle>
                    <DialogDescription>
                        {variant === 'nplus1'
                            ? 'Заявка будет направлена его непосредственному руководителю. Выберите, что сделать дальше.'
                            : 'Сотрудники сами заводят заявки на доступы. Вам — только согласовать. Это быстрее и без рутины.'}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-2">
                    <div className="text-sm font-medium">Отправить ссылку на шаблон</div>
                    <div className="flex gap-2">
                        <Input
                            placeholder="ID/Email сотрудника (поиск/пикер можно подставить)"
                            value={shareTarget}
                            onChange={(e) => setShareTarget(e.target.value)}
                            className="flex-1"
                        />
                        <Button type="button" onClick={variant === 'nplus1' ? handleSendToN : handleSendLink}>
                            {variant === 'nplus1' ? 'Рук-лю N: Отправить' : 'Отправить сотруднику'}
                        </Button>
                    </div>
                    <Textarea
                        placeholder="Комментарий (необязательно)"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                </div>

                <div className="h-px bg-border my-2" />

                <div className="space-y-2">
                    <div className="text-sm font-medium">Или продолжить оформление самому</div>
                    <div className="grid gap-2">
                        <Select value={reason} onValueChange={setReason}>
                            <SelectTrigger><SelectValue placeholder="Причина" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="urgent">Срочно сегодня</SelectItem>
                                <SelectItem value="absent">Сотрудник отсутствует</SelectItem>
                                <SelectItem value="mass">Массовая заявка</SelectItem>
                                <SelectItem value="other">Другое</SelectItem>
                            </SelectContent>
                        </Select>
                        {reason === 'other' && (
                            <Textarea
                                placeholder="Пояснение"
                                value={reasonComment}
                                onChange={(e) => setReasonComment(e.target.value)}
                            />
                        )}
                        <Button variant="outline" onClick={handleContinue}>
                            Продолжить самому
                        </Button>
                    </div>
                </div>

                <DialogFooter className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Checkbox checked={dontShow} onCheckedChange={(v) => setDontShow(Boolean(v))} />
                        Больше не показывать
                    </label>
                    <Button variant="ghost" onClick={() => onOpenChange(false)}>Закрыть</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
