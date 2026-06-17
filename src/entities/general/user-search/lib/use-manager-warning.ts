import { useState } from 'react';
import type { UnifiedUser } from '../model/types';
import {
  shouldShowManagerWarning,
  isManagerWarningShown,
  markManagerWarningAsShown,
} from './manager-validation';
import { useUser } from '@/shared/context/user-context';

interface UseManagerWarningParams {
  checkManager: boolean;
  onUserSelect: (user: UnifiedUser) => void;
}

interface UseManagerWarningReturn {
  showManagerWarning: boolean;
  pendingUser: UnifiedUser | null;
  handleUserSelect: (user: UnifiedUser) => void;
  handleConfirmSelection: () => void;
  handleCancelSelection: () => void;
  setShowManagerWarning: (show: boolean) => void;
}

export function useManagerWarning({
  checkManager,
  onUserSelect,
}: UseManagerWarningParams): UseManagerWarningReturn {
  const currentUser = useUser();
  const [showManagerWarning, setShowManagerWarning] = useState(false);
  const [pendingUser, setPendingUser] = useState<UnifiedUser | null>(null);

  const handleUserSelect = (selectedUser: UnifiedUser) => {
    if (
      shouldShowManagerWarning(selectedUser, currentUser, checkManager) &&
      !isManagerWarningShown()
    ) {
      setPendingUser(selectedUser);
      setShowManagerWarning(true);
    } else {
      onUserSelect(selectedUser);
    }
  };

  const handleConfirmSelection = () => {
    if (pendingUser) {
      markManagerWarningAsShown();
      onUserSelect(pendingUser);
    }
    setPendingUser(null);
    setShowManagerWarning(false);
  };

  const handleCancelSelection = () => {
    setPendingUser(null);
    setShowManagerWarning(false);
  };

  return {
    showManagerWarning,
    pendingUser,
    handleUserSelect,
    handleConfirmSelection,
    handleCancelSelection,
    setShowManagerWarning,
  };
}
