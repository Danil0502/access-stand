import { UnifiedUser } from '../../../model/types';
import { SelectedUserBadge } from './selected-user-badge';

export const SelectedUserList = ({
  users,
  onRemove,
  renderUser,
}: {
  users: UnifiedUser[];
  onRemove: (id: number) => void;
  renderUser?: (user: UnifiedUser, onRemove: () => void) => React.ReactNode;
}) => (
  <div className="flex flex-wrap gap-2">
    {users.map((user) =>
      renderUser ? (
        renderUser(user, () => onRemove(user.id))
      ) : (
        <SelectedUserBadge key={user.id} user={user} onRemove={() => onRemove(user.id)} />
      )
    )}
  </div>
);
