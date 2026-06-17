import { Badge } from '@/shared/ui/components/badge';
import { CalendarCheck2, CalendarClock, CalendarX2, ShieldQuestionMarkIcon } from 'lucide-react';
import { ReactElement } from 'react';

export const EntityTaskStatus = ({ taskStatus }: { taskStatus: string }) => {
  const map: Record<string, { label: string; className: string; icon: ReactElement }> = {
    completed: {
      label: 'Выполнено',
      className: 'bg-green-100/50 text-green-800 dark:bg-green-100/10 dark:text-green-500',
      icon: <CalendarCheck2 className="w-4 h-4" />,
    },
    approved: {
      label: 'Согласовано',
      className: 'bg-green-100/50 text-green-800 dark:bg-green-100/10 dark:text-green-500',
      icon: <CalendarClock className="w-4 h-4" />,
    },
    in_progress: {
      label: 'В процессе',
      className: 'bg-sky-100/50 text-sky-800 dark:bg-sky-100/10 dark:text-sky-500',
      icon: <CalendarClock className="w-4 h-4" />,
    },
    rejected: {
      label: 'Отклонено',
      className: 'bg-red-100/50 text-red-800 dark:bg-red-100/10 dark:text-red-500',
      icon: <CalendarX2 className="w-4 h-4" />,
    },
    failed: {
      label: 'Неудачно',
      className: 'bg-red-100/50 text-red-800 dark:bg-red-100/10 dark:text-red-500',
      icon: <CalendarX2 className="w-4 h-4" />,
    },
    workflow_error: {
      label: 'Ошибка процесса',
      className: 'bg-red-100/50 text-red-800 dark:bg-red-100/10 dark:text-red-500',
      icon: <CalendarX2 className="w-4 h-4" />,
    },
    on_approval: {
      label: 'На согласовании',
      className: 'bg-yellow-100/50 text-yellow-800 dark:bg-yellow-100/10 dark:text-yellow-500',
      icon: <CalendarClock className="w-4 h-4" />,
    },
    created: {
      label: 'Создано',
      className: 'bg-yellow-100/50 text-yellow-800 dark:bg-yellow-100/10 dark:text-yellow-500',
      icon: <CalendarClock className="w-4 h-4" />,
    },
    cancelled: {
      label: 'Отменено',
      className: 'bg-yellow-100/50 text-yellow-800 dark:bg-yellow-100/10 dark:text-yellow-500',
      icon: <CalendarX2 className="w-4 h-4" />,
    },
  };

  const unknownStatus = {
    label: 'Не определено',
    icon: <ShieldQuestionMarkIcon className="w-4 h-4" />,
  };

  const status = map[taskStatus];
  return (
    <Badge variant="default" className={`${status?.className ?? 'bg-muted'} px-1`}>
      {status.icon || unknownStatus.icon} {status?.label ?? unknownStatus.label}
    </Badge>
  );
};
