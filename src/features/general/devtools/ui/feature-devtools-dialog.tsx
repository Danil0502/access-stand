'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog';
import { Label } from '@/shared/ui/components/label';
import { Switch } from '@/shared/ui/components/switch';
import { useMockStore } from '@/shared/lib';
import { useUser } from '@/shared/context/user-context';

interface DevSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FeatureDevtoolsDialog = ({ open, onOpenChange }: DevSettingsDialogProps) => {
  const user = useUser();
  const { useMock, setUseMock, canUseMock } = useMockStore();

  // Проверяем наличие необходимых ролей
  const hasRequiredRole =
    user?.roles?.some((role) => role === 'access_admin' || role === 'access_okud') ?? false;

  // В dev режиме показываем всегда, в prod - только с нужными ролями
  const isDev = process.env.NODE_ENV === 'development';
  const shouldShow = isDev || (canUseMock && hasRequiredRole);

  // Если нет доступа, не показываем диалог
  if (!shouldShow) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Developer Settings</DialogTitle>
        </DialogHeader>
        <div className="flex items-center justify-between mt-4">
          <Label htmlFor="mock-switch">Use Mocks</Label>
          <Switch
            id="mock-switch"
            checked={useMock}
            onCheckedChange={setUseMock}
            disabled={!canUseMock}
          />
        </div>
        {!isDev && (
          <div className="mt-4 p-3 bg-muted rounded-md">
            <p className="text-sm text-muted-foreground">
              Доступ разрешен для ролей: <strong>access_admin</strong>, <strong>access_okud</strong>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Ваши роли: {user?.roles?.length ? user.roles.join(', ') : 'Нет ролей'}
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
