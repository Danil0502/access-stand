'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/components/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/components/tooltip';

interface DowntimesDetailsApproversProps {
  photo?: string;
  email: string;
  fullName: string;
  structsFullName: string;
  manager?: string;
  position?: string;
}

export const EntityTaskApprover: React.FC<DowntimesDetailsApproversProps> = ({
  photo,
  email,
  fullName,
  position,
  structsFullName,
  manager,
}) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={photo} alt={fullName} />
            <AvatarFallback>NA</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium underline underline-offset-4 decoration-dotted cursor-help">
            {fullName}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-150 mr-auto">
        <div className="text-sm">
          <div>{fullName}</div>
          <div className="text-xs">{position}</div>
          <div className="text-xs">{email}</div>
          <div className="text-xs">{structsFullName}</div>
          {manager && <div className="text-xs">Руководитель: {manager}</div>}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
