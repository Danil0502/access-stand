import { postTaskApprove, PostTaskChangeStatusParams } from '@/entities/tasks';
import { useMutationToast } from '@/shared/ui/hooks/use-mutation-toast';
import { Button } from '@/shared/ui/components/button';

export function FeatureTaskApprove(task_id: PostTaskChangeStatusParams) {
  const mutation = useMutationToast(postTaskApprove, {
    invalidateKeys: [['getTasksToApprovers']],
  });

  const handleApprove = () => {
    mutation.mutate(task_id);
  };
  return (
    <Button size="sm" variant="outline-success" onClick={handleApprove}>
      Согласовать
    </Button>
  );
}
