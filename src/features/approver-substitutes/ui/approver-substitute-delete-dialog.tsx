'use client';

import { ApproverSubstituteItem } from '@/entities/approver-substitutes';

import { Button } from '@/shared/ui/components/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/components/dialog';

type ApproverSubstituteDeleteDialogProps = {
  open: boolean;
  item: ApproverSubstituteItem | null;
  isPending?: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

export function ApproverSubstituteDeleteDialog({
  open,
  item,
  isPending,
  onOpenChange,
  onConfirm,
}: ApproverSubstituteDeleteDialogProps) {
  const blacklistedUserName =
    item?.blacklistedUser?.fullName ?? item?.blacklistedUser?.email ?? '—';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Удалить замещение?</DialogTitle>

          <DialogDescription>
            Будет удалена запись замещения для сотрудника:{' '}
            {blacklistedUserName}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Отмена
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={onConfirm}
          >
            {isPending ? 'Удаление...' : 'Удалить'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}