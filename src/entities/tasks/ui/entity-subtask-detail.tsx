import { Alert, AlertTitle } from '@/shared/ui/components/alert';
import { CalendarPlus, CalendarSync, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/shared/ui/components/button';
import { useState } from 'react';
import { EntityTaskStatus, SubtaskDetailsParams } from '@/entities/tasks';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { SubTaskMessage } from '@/entities/tasks/ui/entity-task-message';
import { cn } from '@/shared/ui/utils';
import { RenderDetails } from '@/entities/tasks/ui/details/render-details';

interface EntitySubtaskDetailProps {
  subtask: SubtaskDetailsParams[];
}

export const EntitySubtaskDetail = ({ subtask }: EntitySubtaskDetailProps) => {
  const [openSubtask, setOpenSubtask] = useState<Record<number, boolean>>({});

  const toggleSummary = (id: number) => {
    setOpenSubtask((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <hr className="w-3/5 h-1 mx-auto my-4 bg-gray-100 border-0 rounded-sm md:my-4 dark:bg-gray-700" />
      {subtask.map((task) => (
        <Alert key={task.id} className="flex flex-col gap-2 px-3 pt-2">
          <div className="flex items-center gap-2 w-full">
            <AlertTitle className="flex items-center gap-2">{task.subject}</AlertTitle>
            <div className="ml-auto flex items-center space-x-2">
              <EntityTaskStatus taskStatus={task.status} />
              <Button
                variant="ghost"
                className="text-xs h-7"
                onClick={() => toggleSummary(task.id)}
              >
                {openSubtask[task.id] ? (
                  <>
                    Свернуть <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Подробнее <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {(task.created_at || task.updated_at || task.id) && (
            <div
              className={cn(
                'grid text-sm gap-2',
                task.id ? (task.updated_at ? 'grid-cols-3' : 'grid-cols-2') : 'grid-cols-2'
              )}
            >
              {task.id && (
                <div className="flex items-center gap-1">
                  <span>#ID:</span> {task.id}
                </div>
              )}

              {task.created_at && (
                <div className="flex items-center gap-1">
                  <CalendarPlus size={16} />
                  {format(new Date(task.created_at), "dd.MM.yyyy 'в' HH:mm", {
                    locale: ru,
                  })}
                </div>
              )}

              {task.updated_at && (
                <div className="ml-auto flex items-center gap-1">
                  <CalendarSync size={16} />
                  {format(new Date(task.updated_at), "dd.MM.yyyy 'в' HH:mm", {
                    locale: ru,
                  })}
                </div>
              )}
            </div>
          )}

          {openSubtask[task.id] && (
            <div className="space-y-1 w-full">
              {task.details.map((item, index) => (
                <div key={index} className="w-full">
                  <RenderDetails detail={item} />
                </div>
              ))}
            </div>
          )}

          {task?.message && (
            <SubTaskMessage subTaskMessage={task.message} taskStatus={task.status} />
          )}
        </Alert>
      ))}
    </>
  );
};
