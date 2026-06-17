import React from 'react';
import { Badge } from '@/shared/ui/components/badge';
import { UserDetailItem } from '@/entities/tasks';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/components/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';

interface UsersDetailProps {
  detail: UserDetailItem;
}

export const TaskDetailUsers: React.FC<UsersDetailProps> = ({ detail }) => {
  if (!detail.value || detail.value.length === 0) return null;

  return (
    <div className="text-sm flex items-center">
      <span className="text-muted-foreground mr-1">Пользователи:</span>
      <div className="flex flex-row items-center gap-4">
        {detail.value.map((user, index) => (
          <Tooltip key={index}>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={user.photo} alt={user.fullName} />
                  <AvatarFallback>NA</AvatarFallback>
                </Avatar>
                <span className="font-medium underline underline-offset-4 decoration-dotted cursor-help">
                  {user.fullName}
                  {user.isVip && (
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1 bg-purple-500 text-white"
                    >
                      <i className="fa-regular fa-crown"></i>
                    </Badge>
                  )}
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="max-w-150 mr-auto">
              <div className="text-sm">
                <div>{user.fullName}</div>
                <div className="text-xs">{user.position}</div>
                <div className="text-xs">{user.email}</div>
                <div className="text-xs">{user.prStructTreeFullName}</div>
              </div>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  );
};
