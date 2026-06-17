import { DatetimeDetailItem } from '@/entities/tasks';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import React from 'react';

interface DatetimeDetailProps {
  detail: DatetimeDetailItem;
}

export const TaskDetailDatetime: React.FC<DatetimeDetailProps> = ({ detail }) => (
  <div className="flex items-center gap-1">
    <span className="text-sm text-muted-foreground">{detail.label}:</span>
    <span className="text-sm">
      {format(new Date(detail.value), 'dd.MM.yyyy HH:mm', {
        locale: ru,
      })}
    </span>
  </div>
);
