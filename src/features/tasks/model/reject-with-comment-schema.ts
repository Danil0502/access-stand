import z from 'zod';

export const rejectWithComment = z.object({
  comments: z.string({ error: 'Комментарий обязателен к заполнению' }),
  task_id: z.number({ error: 'Не удалось определить номер задачи' }),
});

export type RejectWithCommentFormData = z.infer<typeof rejectWithComment>;
