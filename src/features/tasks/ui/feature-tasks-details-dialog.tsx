import { Button } from '@/shared/ui/components/button';
import {
  DialogContent,
  DialogTrigger,
  Dialog,
  DialogHeader,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from '@/shared/ui/components/dialog';
import { EntityTaskDetails, GetTaskByIdParams } from '@/entities/tasks';
import { useGetTaskDetailsById } from '@/features/tasks';
import { Skeleton } from '@/shared/ui/components/skeleton';
import { EntityAlertDestructive } from '@/entities/general';
import { DialogTitle } from '@radix-ui/react-dialog';
import { EntitySubtaskDetail } from '@/entities/tasks/ui/entity-subtask-detail';
import { ScrollArea } from '@/shared/ui/components/scroll-area';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { useEffect, useRef, useState } from 'react';

export const FeatureTasksDetailsDialog = ({ taskId }: GetTaskByIdParams) => {
  const { data, isLoading, isError, error, refetch } = useGetTaskDetailsById({ taskId });

  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollbarPadding, setShowScrollbarPadding] = useState(false);
  useEffect(() => {
    if (scrollRef.current) {
      const hasOverflow = scrollRef.current.scrollHeight > scrollRef.current.clientHeight;
      setShowScrollbarPadding(hasOverflow);
    }
  }, [data, isLoading]);

  const handleOpen = async () => {
    await refetch();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="cursor-pointer" variant="secondary" size="sm" onClick={handleOpen}>
          Детали
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] max-h-[86vh]" showCloseButton={false}>
        <VisuallyHidden>
          <DialogHeader>
            <DialogTitle>
              {data?.subject || 'Детали задачи'} №{data?.id}
            </DialogTitle>
            <DialogDescription>Детали заявки </DialogDescription>
          </DialogHeader>
        </VisuallyHidden>
        <ScrollArea className={`max-h-[calc(86vh-10rem)] ${showScrollbarPadding ? 'pr-4' : ''}`}>
          <div className="space-y-2">
            {data && !isLoading && <EntityTaskDetails task={data} />}
            {data && !isLoading && data.subtasks.length > 0 && (
              <EntitySubtaskDetail subtask={data.subtasks} />
            )}
            {isLoading && (
              <>
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-24 w-full" />
              </>
            )}
            {isError && <EntityAlertDestructive errorMessage={error?.message} />}
          </div>
        </ScrollArea>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Закрыть</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
