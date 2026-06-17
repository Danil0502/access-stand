import z from 'zod';

export const kafkaAddUsersToTopicsSchema = z.object({
  topics: z
    .array(z.string().min(1, 'Топик не может быть пустым'))
    .min(1, 'Необходимо выбрать хотя бы один топик'),

  kafka_users: z
    .array(
      z.object({
        accountType: z.enum(['existing', 'new']),

        name: z
          .string({ error: 'Пользователь обязателен к заполнению' })
          .trim()
          .min(1, 'Выберите или введите пользователя'),

        ip: z.string().nullable(),

        idempotence: z.boolean(),

        accessLevel: z.enum(['read', 'full']),
      }),
    )
    .min(1, 'Необходимо добавить хотя бы одного пользователя'),
});

export type KafkaAddUsersToTopicsFormData = z.infer<
  typeof kafkaAddUsersToTopicsSchema
>;