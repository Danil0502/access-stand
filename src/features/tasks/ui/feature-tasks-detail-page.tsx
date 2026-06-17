import { EntityTaskDetails } from '@/entities/tasks';
import { EntitySubtaskDetail } from '@/entities/tasks/ui/entity-subtask-detail';
import { GetTaskDetailsById } from '@/entities/tasks';

type FeatureTasksDetailPageProps = {
  task: GetTaskDetailsById;
};

export function FeatureTasksDetailPage({ task }: FeatureTasksDetailPageProps) {
  return (
    <>
      <EntityTaskDetails task={task} />
      {task.subtasks.length > 0 && <EntitySubtaskDetail subtask={task.subtasks} />}
    </>
  );
}
