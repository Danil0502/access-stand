import { z } from 'zod';

export const featureSearchUsersTemplateSingle = z
  .array(
    z.object({
      email: z.string().nonempty('Сотрудник не выбран'),
    })
  )
  .min(1, 'Выберите хотя бы одного сотрудника');

export const featureSearchUsersTemplateMultiple = z
  .array(
    z.object({
      email: z.string().nonempty('Сотрудник не выбран'),
    })
  )
  .min(1, 'Выберите хотя бы одного сотрудника')
  .max(10, 'Должно быть выбрано не более 10 пользователей');

export const featureSearchUsersTemplateMultipleOptional = z
  .array(
    z.object({
      email: z.string().nonempty('Сотрудник не выбран'),
    })
  )
  .max(10, 'Должно быть выбрано не более 10 пользователей');
