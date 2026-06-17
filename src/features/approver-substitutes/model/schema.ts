import z from 'zod';

export const approverSubstituteSchema = z.object({
  blacklisted_user_id: z
    .number({ error: 'Выберите согласующего, которого нужно заменить' })
    .min(1, 'Выберите согласующего, которого нужно заменить'),

  substitute_user_id: z
    .number({ error: 'Выберите замещающего согласующего' })
    .min(1, 'Выберите замещающего согласующего'),
});

export type ApproverSubstituteFormData = z.infer<
  typeof approverSubstituteSchema
>;