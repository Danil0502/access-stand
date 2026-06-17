import { TaskDetailItem } from '@/entities/tasks';
import React from 'react';

interface BooleanDetailProps {
  detail: TaskDetailItem;
}

export const TaskDetailBoolean: React.FC<BooleanDetailProps> = ({ detail }) => (
  <div className="flex items-center gap-1">
    <span className="text-sm text-muted-foreground">{detail.label}:</span>{' '}
    <span className="text-sm">{detail.value ? 'Да' : 'Нет'}</span>
  </div>
);
