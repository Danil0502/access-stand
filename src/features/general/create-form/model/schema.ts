import { z } from 'zod';

export const createFormSchema = z.object({
  fullName: z.string().min(2, 'Введите корректное ФИО'),
  fullName2: z.string().min(2, 'Введите корректное ФИО'),
  fullName3: z.string().min(2, 'Введите корректное ФИО'),
  comment: z.string().min(3, 'Комментарий слишком короткий'),
  date: z.string().min(1, 'Дата обязательна'),
  users: z
    .array(
      z.object({
        email: z.string().nonempty('Сотрудник не выбран'),
      })
    )
    .min(1, 'Выберите хотя бы одного сотрудника'),
  approvers: z
    .array(
      z.object({
        email: z.string().nonempty('Сотрудник не выбран'),
      })
    )
    .min(1, 'Выберите хотя бы одного сотрудника'),
  roles: z
    .array(
      z.object({
        email: z.string().nonempty('Сотрудник не выбран'),
      })
    )
    .min(1, 'Выберите хотя бы одного сотрудника'),
  combobox: z.array(z.int()),
});

export type CreateFormData = z.infer<typeof createFormSchema>;
