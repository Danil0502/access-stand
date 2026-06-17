import type { UnifiedUser } from '../model/types';
import type { User } from '@/shared/lib/user.types';

const MANAGER_WARNING_STORAGE_KEY = 'manager-warning-shown';

export function shouldShowManagerWarning(
  selectedUser: UnifiedUser,
  currentUser: User,
  checkManagerEnabled: boolean
): boolean {
  if (!checkManagerEnabled || !currentUser?.email || !selectedUser.manager) {
    return false;
  }

  const userEmail = currentUser.email.toLowerCase();
  const managerEmail = selectedUser.manager.toLowerCase();

  return userEmail === managerEmail;
}

export function isManagerWarningShown(): boolean {
  try {
    return sessionStorage.getItem(MANAGER_WARNING_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markManagerWarningAsShown(): void {
  try {
    sessionStorage.setItem(MANAGER_WARNING_STORAGE_KEY, 'true');
  } catch {
    // Игнорируем ошибки
  }
}
