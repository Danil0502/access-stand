import { Alert, AlertTitle } from '@/shared/ui/components/alert';
import { CircleFadingArrowUpIcon, OctagonAlert, ShieldAlert } from 'lucide-react';

export const SubTaskMessage = ({
  taskStatus,
  subTaskMessage,
}: {
  taskStatus: string;
  subTaskMessage: string;
}) => {
  switch (taskStatus) {
    case 'completed':
    case 'approved':
    case 'in_progress':
      return (
        <div className="w-full space-y-4">
          <Alert className="whitespace-normal break-all bg-emerald-500/10 dark:bg-emerald-600/30 border-none">
            <CircleFadingArrowUpIcon className="h-4 w-4 !text-emerald-500" />
            <AlertTitle>{subTaskMessage}</AlertTitle>
          </Alert>
        </div>
      );
    case 'on_approval':
    case 'cancelled':
      return (
        <div className="w-full space-y-4">
          <Alert className="whitespace-normal break-all bg-amber-500/10 dark:bg-amber-600/30 border-none">
            <ShieldAlert className="h-4 w-4 !text-amber-500" />
            <AlertTitle>{subTaskMessage}</AlertTitle>
          </Alert>
        </div>
      );
    case 'rejected':
    case 'failed':
    case 'workflow_error':
      return (
        <div className="w-full space-y-4">
          <Alert className="whitespace-normal break-all bg-destructive/10 dark:bg-destructive/20 border-none">
            <OctagonAlert className="h-4 w-4 !text-destructive" />
            <AlertTitle>{subTaskMessage}</AlertTitle>
          </Alert>
        </div>
      );
    case 'created':
    default:
      return (
        <div className="w-full space-y-4">
          <Alert className="whitespace-normal break-all bg-blue-500/10 dark:bg-blue-600/30 border-none">
            <CircleFadingArrowUpIcon className="h-4 w-4 !text-blue-500" />
            <AlertTitle>{subTaskMessage}</AlertTitle>
          </Alert>
        </div>
      );
  }
};
