import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';
import { Button } from '@/shared/ui/components/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/shared/ui/components/tooltip';
import { X } from 'lucide-react';
import { UnifiedUser } from '../../../model/types';
import { IconQuestionMark } from '@tabler/icons-react';

export const SelectedUserBadge = ({
  user,
  onRemove,
}: {
  user: UnifiedUser;
  onRemove: () => void;
}) => {
  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-xl border p-2 shadow-sm bg-card">
      <div className="flex items-center gap-3">
        <Avatar className="h-9 w-9">
          <AvatarImage src={user.photo} alt={user.fullname} />
          <AvatarFallback>
            {user.fullname
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-sm font-medium">{user.fullname}</span>
          <span className="text-xs text-muted-foreground">{user.email}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  type="button"
                >
                  <IconQuestionMark className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>{user.position ? user.position : 'Должность не определена'}</p>
                {user.department && (
                  <p className="text-xs text-muted-foreground">{user.department}</p>
                )}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onRemove}
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  type="button"
                >
                  <X className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>
                  Удалить{' '}
                  {user.fullname ? `(${user.fullname}) из списка` : 'пользователя из списка'}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
};
