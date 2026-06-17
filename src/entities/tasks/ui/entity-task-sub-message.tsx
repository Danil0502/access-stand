import { cn } from '@/shared/ui/utils';
import { CircleCheck, CircleX, CircleHelp, Info } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  completed: <CircleCheck className="w-4 h-4 mr-2 text-success" />,
  approved: <CircleCheck className="w-4 h-4 mr-2 text-success" />,
  in_progress: <CircleCheck className="w-4 h-4 mr-2 text-success" />,
  rejected: <CircleX className="w-4 h-4 mr-2 text-destructive" />,
  failed: <CircleX className="w-4 h-4 mr-2 text-destructive" />,
  workflow_error: <CircleX className="w-4 h-4 mr-2 text-destructive" />,
  on_approval: <CircleHelp className="w-4 h-4 mr-2 text-warning" />,
  created: <CircleHelp className="w-4 h-4 mr-2 text-warning" />,
  cancelled: <CircleHelp className="w-4 h-4 mr-2 text-warning" />,
};

export const EntityTaskSubMessage = ({
  taskStatus,
  subTaskMessage,
}: {
  taskStatus: string;
  subTaskMessage: string;
}) => {
  const baseClasses = 'flex items-center text-sm px-2 py-1 rounded-md';
  let bgClass = 'bg-muted';
  let textClass = 'text-muted-foreground';

  if (['completed', 'approved', 'in_progress'].includes(taskStatus)) {
    bgClass = 'bg-green-100';
    textClass = 'text-green-800';
  } else if (['rejected', 'failed', 'workflow_error'].includes(taskStatus)) {
    bgClass = 'bg-red-100';
    textClass = 'text-red-800';
  } else if (['on_approval', 'created', 'cancelled'].includes(taskStatus)) {
    bgClass = 'bg-yellow-100';
    textClass = 'text-yellow-800';
  }

  const icon = iconMap[taskStatus] ?? <Info className="w-4 h-4 mr-2" />;

  return (
    <div className={cn(baseClasses, bgClass, textClass)}>
      {icon}
      {subTaskMessage}
    </div>
  );
};
