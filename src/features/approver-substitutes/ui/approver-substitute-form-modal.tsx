'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  ApproverSubstituteItem,
  approverSubstitutesQueryKeys,
  usePostApproverSubstitute,
  usePutApproverSubstitute,
} from '@/entities/approver-substitutes';

import {
  GetSearchUsersParams,
  Search,
  useGetUsers,
} from '@/entities/general';

import { Button } from '@/shared/ui/components/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/components/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/shared/ui/components/form';

import { useQueryClient } from '@tanstack/react-query';

import {
  ApproverSubstituteFormData,
  approverSubstituteSchema,
} from '../model/schema';

type ApproverSubstituteFormModalProps = {
  open: boolean;
  item: ApproverSubstituteItem | null;
  onOpenChange: (open: boolean) => void;
};

export function ApproverSubstituteFormModal({
  open,
  item,
  onOpenChange,
}: ApproverSubstituteFormModalProps) {
  const queryClient = useQueryClient();

  const isEdit = Boolean(item);

  const form = useForm<ApproverSubstituteFormData>({
    resolver: zodResolver(approverSubstituteSchema),
    defaultValues: {
      blacklisted_user_id: 0,
      substitute_user_id: 0,
    },
  });

  const { control, handleSubmit } = form;

  const createMutation = usePostApproverSubstitute();
  const updateMutation = usePutApproverSubstitute();

  useEffect(() => {
    if (!open) return;

    form.reset({
      blacklisted_user_id: item?.blacklistedUserId ?? 0,
      substitute_user_id: item?.substituteUserId ?? 0,
    });
  }, [open, item, form]);

  const invalidateList = () => {
    queryClient.invalidateQueries({
      queryKey: approverSubstitutesQueryKeys.list(),
    });
  };

  const onSubmit = (values: ApproverSubstituteFormData) => {
    if (item) {
      updateMutation.mutate(
        {
          id: item.id,
          substitute_user_id: values.substitute_user_id,
        },
        {
          onSuccess: () => {
            invalidateList();
            onOpenChange(false);
          },
        },
      );

      return;
    }

    createMutation.mutate(values, {
      onSuccess: () => {
        invalidateList();
        onOpenChange(false);
      },
    });
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Изменить замещение' : 'Добавить замещение'}
          </DialogTitle>

          <DialogDescription>
            Выберите согласующего и сотрудника, который будет его заменять.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {!isEdit && (
              <FormField
                control={control}
                name="blacklisted_user_id"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormControl>
                      <Search
                        useSearchHook={useGetUsers}
                        params={{} as GetSearchUsersParams}
                        mode="single"
                        valueTransformer={(users) => users[0]?.id ?? 0}
                        onChange={field.onChange}
                        error={!!fieldState.error?.message}
                        buttonSearch
                        placeholder="Кого заменить"
                        withPosition
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {isEdit && item?.blacklistedUser && (
              <div className="rounded-md border bg-muted/40 p-3 text-sm">
                <div className="text-muted-foreground">
                  Заменяемый согласующий
                </div>

                <div className="mt-1 font-medium">
                  {item.blacklistedUser.fullName}
                </div>

                {item.blacklistedUser.email && (
                  <div className="text-xs text-muted-foreground">
                    {item.blacklistedUser.email}
                  </div>
                )}
              </div>
            )}

            <FormField
              control={control}
              name="substitute_user_id"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormControl>
                    <Search
                      useSearchHook={useGetUsers}
                      params={{} as GetSearchUsersParams}
                      mode="single"
                      valueTransformer={(users) => users[0]?.id ?? 0}
                      onChange={field.onChange}
                      error={!!fieldState.error?.message}
                      buttonSearch
                      placeholder="Кто будет заменять"
                      withPosition
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Отмена
              </Button>

              <Button type="submit" disabled={isPending}>
                {isPending
                  ? 'Сохранение...'
                  : isEdit
                    ? 'Сохранить'
                    : 'Добавить'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}