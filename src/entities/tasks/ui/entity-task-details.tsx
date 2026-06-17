import { TaskDetailsProps } from '@/entities/tasks';
import { RenderDetails } from '@/entities/tasks/ui/details/render-details';

export const EntityTaskDetails: React.FC<TaskDetailsProps> = ({ task }) => {
  return (
    <>
      <p className="text-base font-medium">Основная информация по задаче</p>
      {task.details.map((detail) => (
        <div key={detail.key} className="mt-2">
          <RenderDetails detail={detail} />
        </div>
      ))}
    </>
  );
};
