'use client';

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
import { GetTaskByIdParams, useGetTaskApprovers } from '@/entities/tasks';
import { Skeleton } from '@/shared/ui/components/skeleton';
import { EntityAlertDestructive } from '@/entities/general';
import { DialogTitle } from '@radix-ui/react-dialog';
import { ScrollArea } from '@/shared/ui/components/scroll-area';
import { EntityTaskApprover } from '@/entities/tasks/ui/entity-tasks-approver';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/components/alert';
import { useEffect, useRef, useState } from 'react';
import { CircleQuestionMark } from 'lucide-react';

export const FeatureTasksApproversDialog = ({ taskId }: GetTaskByIdParams) => {
  const { data, isLoading, isError, error, refetch } = useGetTaskApprovers({ taskId });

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
          Согласующие
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] max-h-[86vh]" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Согласующие по задаче</DialogTitle>
          <VisuallyHidden>
            <DialogDescription>Детали заявки </DialogDescription>
          </VisuallyHidden>
        </DialogHeader>
        <ScrollArea
          ref={scrollRef}
          className={`max-h-[calc(86vh-10rem)] ${showScrollbarPadding ? 'pr-4' : ''}`}
        >
          <div className="space-y-2">
            <div className="flex flex-row items-center gap-4">
              {data &&
                data.length > 0 &&
                !isLoading &&
                data.map((approver, idx) => (
                  <EntityTaskApprover
                    key={idx}
                    photo={approver.photo}
                    email={approver.email}
                    fullName={approver.fullName}
                    structsFullName={approver.prStructTreeFullName}
                    manager={approver.managerEmail}
                    position={approver.position}
                  />
                ))}
            </div>
            {data && data.length === 0 && (
              <Alert>
                <CircleQuestionMark />
                <AlertTitle>Ничего не найдено</AlertTitle>
                <AlertDescription>Для данной задачи согласующие не тербуются</AlertDescription>
              </Alert>
            )}
            {isLoading && (
              <>
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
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
