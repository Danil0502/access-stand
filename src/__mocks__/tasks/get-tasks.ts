import { GetTasks, GetTasksFilterParams } from '@/entities/tasks/model/types';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const getTasksMock = async (params?: GetTasksFilterParams): Promise<GetTasks> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return getTasks;
};

const getTasks: GetTasks = {
  data: [
    {
      id: 260308,
      omni_number: 260308,
      status: 'on_approval',
      created_at: '2025-07-31T11:28:46.000000Z',
      sender: {
        fullName: 'Фамилия Имя Отчество',
        email: 'BeliaevNO@alfastrah.ru',
        position: 'Старший разработчик',
        structsFullName:
          'Штаб-квартира/Департамент информационных технологий/Группа развития процессов разработки',
      },
      approved_by: null,
      subject: 'Согласование удалённого доступа к почтовому ящику',
      summary: [
        {
          label: 'Пользователи',
          value: ['Хохлов Анатолий Михайлович'],
        },
        {
          label: 'date_to',
          value: '27.07.2025',
        },
        {
          label: 'justification',
          value: 'Очень необходимо',
        },
      ],
      message: null,
      approver_message: null,
      next_retry: null,
      contains_vip: false,
    },
    {
      id: 260307,
      omni_number: null,
      status: 'on_approval',
      created_at: '2025-07-31T11:18:12.000000Z',
      sender: {
        fullName: 'Фамилия Имя Отчество',
        email: 'BeliaevNO@alfastrah.ru',
        position: 'Старший разработчик',
        structsFullName:
          'Штаб-квартира/Департамент информационных технологий/Группа развития процессов разработки',
      },
      approved_by: null,
      subject: 'Согласование удалённого доступа к почтовому ящику',
      summary: [
        {
          label: 'Пользователи',
          value: ['Хохлов Анатолий Михайлович'],
        },
        {
          label: 'date_to',
          value: '27.07.2025',
        },
        {
          label: 'justification',
          value: 'Очень необходимо',
        },
      ],
      message: null,
      approver_message: null,
      next_retry: null,
      contains_vip: false,
    },
    {
      id: 260306,
      omni_number: null,
      status: 'on_approval',
      created_at: '2025-07-31T11:17:09.000000Z',
      sender: {
        fullName: 'Фамилия Имя Отчество',
        email: 'BeliaevNO@alfastrah.ru',
        position: 'Старший разработчик',
        structsFullName:
          'Штаб-квартира/Департамент информационных технологий/Группа развития процессов разработки',
      },
      approved_by: null,
      subject: 'Согласование удалённого доступа к почтовому ящику',
      summary: [
        {
          label: 'Пользователи',
          value: [],
        },
        {
          label: 'date_to',
          value: '27.07.2025',
        },
        {
          label: 'justification',
          value: 'Очень необходимо',
        },
      ],
      message: null,
      approver_message: null,
      next_retry: null,
      contains_vip: false,
    },
    {
      id: 260305,
      omni_number: null,
      status: 'on_approval',
      created_at: '2025-07-31T07:49:54.000000Z',
      sender: {
        fullName: 'Фамилия Имя Отчество',
        email: 'BeliaevNO@alfastrah.ru',
        position: 'Старший разработчик',
        structsFullName:
          'Штаб-квартира/Департамент информационных технологий/Группа развития процессов разработки',
      },
      approved_by: null,
      subject: 'Согласование удалённого доступа к почтовому ящику',
      summary: [
        {
          label: 'Пользователи',
          value: ['Петрова Евгения Львовна'],
        },
        {
          label: 'date_to',
          value: '27.07.2025',
        },
        {
          label: 'justification',
          value: 'Очень необходимо',
        },
      ],
      message: null,
      approver_message: null,
      next_retry: null,
      contains_vip: false,
    },
  ],
};
