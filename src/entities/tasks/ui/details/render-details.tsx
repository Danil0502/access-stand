import { RenderDetailByTypeProps } from '@/entities/tasks';
import { TaskDetailString } from '@/entities/tasks/ui/details/task-details-string';
import { TaskDetailDefault } from '@/entities/tasks/ui/details/task-details-default';
import { TaskDetailBoolean } from '@/entities/tasks/ui/details/task-details-boolean';
import { TaskDetailDatetime } from '@/entities/tasks/ui/details/task-detail-datetime';
import { TaskDetailKafkaTopics } from '@/entities/tasks/ui/details/task-details-kafka-topics';
import { TaskDetailKafkaUsers } from '@/entities/tasks/ui/details/task-details-kafka-users';
import { TaskDetailRoles } from '@/entities/tasks/ui/details/task-details-roles';
import { TaskDetailUsers } from '@/entities/tasks/ui/details/tasks-details-users';
import { TaskDetailLink } from '@/entities/tasks/ui/details/task-details-link';
import { TaskDetailArray } from '@/entities/tasks/ui/details/task-detail-array';

export const RenderDetails: React.FC<RenderDetailByTypeProps> = ({ detail }) => {
  switch (detail.type) {
    case 'string':
      return <TaskDetailString detail={detail} />;
    case 'boolean':
      return <TaskDetailBoolean detail={detail} />;
    case 'datetime':
      return <TaskDetailDatetime detail={detail} />;
    case 'kafka_topics':
      return <TaskDetailKafkaTopics detail={detail} />;
    case 'roles':
      return <TaskDetailRoles detail={detail} />;
    case 'users':
      return <TaskDetailUsers detail={detail} />;
    case 'link':
      return <TaskDetailLink detail={detail} />;
    case 'kafka_users':
      return <TaskDetailKafkaUsers detail={detail} />;
    case 'array':
      return <TaskDetailArray detail={detail} />;
    default:
      return <TaskDetailDefault detail={detail} />;
  }
};
