import { PostTaskChangeStatusParams, postTaskReject } from '@/entities/tasks';
import { useMutationToast } from '@/shared/ui/hooks/use-mutation-toast';
import { Button } from '@/shared/ui/components/button';

export function FeatureTaskReject(task_id: PostTaskChangeStatusParams) {
  const mutation = useMutationToast(postTaskReject, {
    invalidateKeys: [['getTasksToApprovers']],
  });

  const handleReject = () => {
    mutation.mutate(task_id);
  };
  return (
    <Button variant="outline-destructive" size="sm" onClick={handleReject}>
      Отказать
    </Button>
  );
}
