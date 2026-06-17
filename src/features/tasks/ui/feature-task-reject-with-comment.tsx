import { useState } from 'react';
import { PostTaskChangeStatusParams, postTaskReject } from '@/entities/tasks';
import { Button } from '@/shared/ui/components/button';
import { useMutationToast } from '@/shared/ui/hooks/use-mutation-toast';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/components/dialog';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/shared/ui/components/form';
import { Textarea } from '@/shared/ui/components/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rejectWithComment, RejectWithCommentFormData } from '@/features/tasks';

export function FeatureTaskRejectWithComment({ task_id }: PostTaskChangeStatusParams) {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<RejectWithCommentFormData>({
    resolver: zodResolver(rejectWithComment),
    defaultValues: { comments: '', task_id },
  });

  const { control, handleSubmit, reset } = form;

  const mutation = useMutationToast(postTaskReject, {
    resetForm: reset,
    invalidateKeys: [['getTasksToApprovers']],
  });

  const onSubmit = (values: RejectWithCommentFormData) => {
    mutation.mutate(values);
    setIsOpen(false);
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(true);
        }}
      >
        Отказать c комментарием
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Отказ в согласовании</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4">
                <FormField
                  control={control}
                  name="comments"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Комментарий"
                          className="h-18"
                          {...field}
                          aria-invalid={!!fieldState.error}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Закрыть</Button>
                </DialogClose>
                <Button type="submit">Отправить</Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Form>
      </Dialog>
    </>
  );
}
