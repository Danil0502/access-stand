'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createFormSchema, CreateFormData } from '../model/schema';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/shared/ui/components/form';
import { Input } from '@/shared/ui/components/input';
import { Button } from '@/shared/ui/components/button';
import { DatePicker } from '@/shared/ui/components/date-picker';
import { GetSearchUsersParams, useGetUsers, useGetApprover, Search } from '@/entities/general';
import React from 'react';
import { useMutationToast } from '@/shared/ui/hooks/use-mutation-toast';
import { postCreateForm } from '@/shared/api/__tests';

export function FeatureCreateForm() {
  const form = useForm<CreateFormData>({
    resolver: zodResolver(createFormSchema),
    defaultValues: {
      fullName: '',
      fullName2: '',
      fullName3: '',
      comment: '',
      date: '',
      users: [],
      roles: [],
      combobox: [],
    },
  });

  const mutation = useMutationToast(postCreateForm, {
    resetForm: form.reset,
  });

  const onSubmit = (values: CreateFormData) => {
    mutation.mutate(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ФИО</FormLabel>
              <FormControl>
                <Input placeholder="Введите ФИО" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fullName2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ФИО</FormLabel>
              <FormControl>
                <Input placeholder="Введите ФИО" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fullName3"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ФИО</FormLabel>
              <FormControl>
                <Input placeholder="Введите ФИО" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="comment"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Комментарий</FormLabel>
              <FormControl>
                <Input placeholder="Введите комментарий" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="date"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel>Дата и время</FormLabel>
              <FormControl>
                <DatePicker
                  value={field.value}
                  onChange={field.onChange}
                  availableDaysAgo={1090}
                  availableDaysAhead={1090}
                  error={!!fieldState.error?.message}
                  withText={true}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="users"
          render={({ field, fieldState }) => (
            <FormItem className={'pb-4'}>
              <FormLabel>Демо поиска пользователей</FormLabel>
              <FormControl>
                <Search
                  useSearchHook={useGetUsers}
                  params={{} as GetSearchUsersParams}
                  mode="multiple"
                  maxCount={3}
                  valueTransformer={(users) => users.map((u) => ({ email: u.email }))}
                  onChange={field.onChange}
                  error={!!fieldState.error?.message}
                  buttonSearch={true}
                  /*renderSelectedUser={(user, onRemove) => (
                    <SelectedUserBadge user={user} onRemove={onRemove} />
                  )}*/
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="approvers"
          render={({ field, fieldState }) => (
            <FormItem className={'pb-4'}>
              <FormLabel>Демо поиска аппруверов</FormLabel>
              <FormControl>
                <Search
                  useSearchHook={useGetApprover}
                  params={{} as GetSearchUsersParams}
                  mode="single"
                  valueTransformer={(users) => users.map((u) => ({ email: u.email }))}
                  onChange={field.onChange}
                  error={!!fieldState.error?.message}
                  buttonSearch={true}
                  /*renderSelectedUser={(user, onRemove) => (
                    <SelectedUserBadge user={user} onRemove={onRemove} />
                  )}*/
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={mutation.isPending}>
          Отправить
        </Button>
      </form>
    </Form>
  );
}
