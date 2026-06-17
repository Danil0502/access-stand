import React from 'react';
import { StringDetailItem } from '@/entities/tasks';

interface StringDetailProps {
  detail: StringDetailItem;
}

export const TaskDetailString: React.FC<StringDetailProps> = ({ detail }) => (
  <>
    {detail.value && detail.value.length != 0 && (
      <div className="flex gap-1">
        <span className="text-sm text-muted-foreground">{detail.label}:</span>
        <span className="text-sm">{detail.value}</span>
      </div>
    )}
  </>
);
