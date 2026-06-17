import React from 'react';
import { RenderDetails } from '@/entities/tasks/ui/details/render-details';
import { RoleDetailItem } from '@/entities/tasks';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/ui/components/tooltip';
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/components/alert';

interface RolesDetailProps {
  detail: RoleDetailItem;
}

export const TaskDetailRoles: React.FC<RolesDetailProps> = ({ detail }) => {
  if (!detail.value || detail.value.length === 0) return null;

  return (
    <>
      <span className="text-base font-medium">{detail.label}</span>
      <div className="flex flex-col gap-y-2">
        {detail.value.map((role, index) => (
          <div key={index}>
            <div className="flex items-center gap-1 flex-wrap mb-1">
              <span className="text-sm text-muted-foreground">Наименование:</span>
              {!role.tech_name && <span className="text-sm">{role.name}</span>}
              {role.tech_name && (
                <Tooltip key={role.tech_name}>
                  <TooltipTrigger className="text-sm">{role.name}</TooltipTrigger>
                  <TooltipContent>
                    <div className="text-xs">{role.tech_name}</div>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
            {role?.additional && (
              <Alert>
                <AlertTitle className="mb-1">Техническая информация</AlertTitle>
                <AlertDescription>
                  {role.additional.map((additional, index) => (
                    <RenderDetails detail={additional} key={index} />
                  ))}
                </AlertDescription>
              </Alert>
            )}
          </div>
        ))}
      </div>
    </>
  );
};
