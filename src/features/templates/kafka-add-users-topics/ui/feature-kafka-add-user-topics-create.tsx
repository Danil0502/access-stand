'use client';

import { useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  postKafkaAddUsersToTopicsCreate,
  useGetKafkaUiTopics,
} from '@/entities/templates';

import {
  GetSearchUsersParams,
  Search,
} from '@/entities/general';

import { useMutationToast } from '@/shared/ui/hooks/use-mutation-toast';
import { Button } from '@/shared/ui/components/button';
import { Checkbox } from '@/shared/ui/components/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/shared/ui/components/form';
import { Input } from '@/shared/ui/components/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select';
import { SelectSearch } from '@/shared/ui/components/select-search';

import {
  kafkaAddUsersToTopicsSchema,
  type KafkaAddUsersToTopicsFormData,
} from '../model/schema';
import { useGetUsers } from '@/entities/general/user-search/hooks';

export function FeatureKafkaAddUsersToTopicsCreate() {
  const form = useForm<KafkaAddUsersToTopicsFormData>({
    resolver: zodResolver(kafkaAddUsersToTopicsSchema),
    defaultValues: {
      topics: [],
      kafka_users: [
        {
          accountType: 'existing',
          name: '',
          ip: null,
          idempotence: false,
          accessLevel: 'read',
        },
      ],
    },
    mode: 'onSubmit',
  });

  const { control, handleSubmit, watch, setValue } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'kafka_users',
  });

  const { data: topicsData } = useGetKafkaUiTopics();

  const topicOptions = useMemo(() => {
    return topicsData ?? [];
  }, [topicsData]);

  const mutation = useMutationToast(postKafkaAddUsersToTopicsCreate, {
    resetForm: form.reset,
  });

  const onSubmit = (values: KafkaAddUsersToTopicsFormData) => {
    mutation.mutate({
      sender_email: null,
      topics: values.topics,
      kafka_users: values.kafka_users.map((user) => ({
        name: user.name.trim(),
        ip: user.ip?.trim() || null,
        idempotence: user.idempotence,
        accessLevel: user.accessLevel,
        createAccount: user.accountType === 'new',
      })),
    });
  };

  const handleAddUser = () => {
    append({
      accountType: 'existing',
      name: '',
      ip: null,
      idempotence: false,
      accessLevel: 'read',
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section className="space-y-3">
          <h3 className="text-base font-semibold">Топики Kafka</h3>

          <FormField
            control={control}
            name="topics"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormControl>
                  <SelectSearch
                    options={topicOptions}
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(Array.isArray(value) ? value : []);
                    }}
                    multiple
                    placeholder="Выберите топики Kafka"
                    errorMessage={!!fieldState.error?.message}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-semibold">Пользователи Kafka</h3>

            <Button type="button" variant="outline" onClick={handleAddUser}>
              Добавить пользователя
            </Button>
          </div>

          <div className="space-y-4">
            {fields.map((item, index) => {
              const accountType = watch(`kafka_users.${index}.accountType`);

              return (
                <div key={item.id} className="space-y-4 rounded-md border p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-medium">
                      Пользователь #{index + 1}
                    </div>

                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => remove(index)}
                      >
                        Удалить
                      </Button>
                    )}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1fr_260px] lg:items-start">
                    <FormField
                      control={control}
                      name={`kafka_users.${index}.name`}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormControl>
                            {accountType === 'existing' ? (
                              <Search
                                useSearchHook={useGetUsers}
                                params={{} as GetSearchUsersParams}
                                mode="single"
                                valueTransformer={(user) =>
                                  user[0]?.email ?? ''
                                }
                                onChange={field.onChange}
                                error={!!fieldState.error?.message}
                                buttonSearch={true}
                                resetTrigger={mutation.isSuccess}
                              />
                            ) : (
                              <Input
                                {...field}
                                placeholder="Введите имя нового Kafka-пользователя"
                                aria-invalid={!!fieldState.error}
                              />
                            )}
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`kafka_users.${index}.accountType`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="grid grid-cols-2 gap-2">
                              <Button
                                type="button"
                                variant={
                                  field.value === 'existing'
                                    ? 'default'
                                    : 'outline'
                                }
                                onClick={() => {
                                  field.onChange('existing');
                                  setValue(`kafka_users.${index}.name`, '');
                                }}
                              >
                                Существующий
                              </Button>

                              <Button
                                type="button"
                                variant={
                                  field.value === 'new'
                                    ? 'default'
                                    : 'outline'
                                }
                                onClick={() => {
                                  field.onChange('new');
                                  setValue(`kafka_users.${index}.name`, '');
                                }}
                              >
                                Новый
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[1fr_220px_180px] lg:items-start">
                    <FormField
                      control={control}
                      name={`kafka_users.${index}.ip`}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              value={field.value ?? ''}
                              onChange={(event) => {
                                field.onChange(event.target.value || null);
                              }}
                              placeholder="IP или маска"
                              aria-invalid={!!fieldState.error}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`kafka_users.${index}.accessLevel`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Уровень доступа" />
                              </SelectTrigger>

                              <SelectContent>
                                <SelectItem value="read">read</SelectItem>
                                <SelectItem value="full">full</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`kafka_users.${index}.idempotence`}
                      render={({ field }) => (
                        <FormItem className="flex h-10 items-center gap-2">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>

                          <span className="text-sm">Idempotence</span>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Отправляем...' : 'Отправить'}
          </Button>
        </div>
      </form>
    </Form>
  );
}