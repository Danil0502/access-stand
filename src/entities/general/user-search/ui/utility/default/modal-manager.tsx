import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/components/dialog';
import { Button } from '@/shared/ui/components/button';

interface ManagerWarningDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ManagerWarningDialog({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
}: ManagerWarningDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Предупреждение</DialogTitle>
          <DialogDescription className="flex-row">
            <span className="flex mt-1 mb-2">
              Вам не нужно тратить время на заполнение форм за своих сотрудников, теперь любой
              сотрудник может самостоятельно запросить доступ.
            </span>
            <span className="flex mb-2">
              Если для доступа требуется согласование руководителя, заявка автоматически будет
              направлена Вам для утверждения, в ином случае согласование может быть некорректно
              маршрутизировано.
            </span>
            <span className="flex">Вы уверены, что хотите продолжить?</span>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Отмена
          </Button>
          <Button onClick={onConfirm}>Продолжить</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
