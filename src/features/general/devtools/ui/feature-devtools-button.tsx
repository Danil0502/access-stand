import { DropdownMenuItem, DropdownMenuShortcut } from '@/shared/ui/components/dropdown-menu';
import { useMockStore } from '@/shared/lib/use-mock-store';
import { useOsKeySymbol } from '@/shared/lib/use-os-key-symbol';
import { useUser } from '@/shared/context/user-context';
import * as React from 'react';

interface DevSettingsMenuItemProps {
  triggerDialog: () => void;
}

export const FeatureDevtoolsButton = ({ triggerDialog }: DevSettingsMenuItemProps) => {
  const user = useUser();
  const canUseMock = useMockStore((state) => state.canUseMock);
  const { osKey } = useOsKeySymbol();

  // Проверяем наличие необходимых ролей
  const hasRequiredRole =
    user?.roles?.some((role) => role === 'access_admin' || role === 'access_okud') ?? false;

  // В dev режиме показываем всегда, в prod - только с нужными ролями
  const isDev = process.env.NODE_ENV === 'development';
  const shouldShow = isDev || (canUseMock && hasRequiredRole);

  if (!shouldShow) return null;

  return (
    <DropdownMenuItem onSelect={triggerDialog}>
      Разработчику
      <DropdownMenuShortcut>{osKey} B</DropdownMenuShortcut>
    </DropdownMenuItem>
  );
};
