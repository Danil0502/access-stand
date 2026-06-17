import type { GetTasksAllParams, GetTasksAllResponse, GetTasksFilter, Task } from '@/entities/tasks';

const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const getFiltersMock = async (): Promise<GetTasksFilter> => {
  await delay();

  return getFilters;
};

export const getTasksMock = async (
  params?: GetTasksAllParams
): Promise<GetTasksAllResponse> => {
  await delay();

  const page = params?.page ?? 1;
  const perPage = 3;

  let filteredTasks = [...tasksMock];

  if (params?.status) {
    filteredTasks = filteredTasks.filter((task) => task.status === params.status);
  }

  if (params?.sender) {
    filteredTasks = filteredTasks.filter((task) =>
      task.sender.email.toLowerCase().includes(params.sender!.toLowerCase())
    );
  }

  if (params?.sort_order === 'asc') {
    filteredTasks.sort(
      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
  } else {
    filteredTasks.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  const total = filteredTasks.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  const data = filteredTasks.slice(start, start + perPage);

  return {
    data,
    meta: {
      current_page: page,
      per_page: perPage,
      total,
      last_page: lastPage,
    },
    links: buildPaginationLinks(page, lastPage),
  };
};

function buildPaginationLinks(currentPage: number, lastPage: number) {
  return [
    {
      url: currentPage > 1 ? `http://localhost:3000/api/tasks?page=${currentPage - 1}` : null,
      label: 'Назад',
      active: false,
    },
    ...Array.from({ length: lastPage }).map((_, index) => {
      const page = index + 1;

      return {
        url: `http://localhost:3000/api/tasks?page=${page}`,
        label: String(page),
        active: page === currentPage,
      };
    }),
    {
      url:
        currentPage < lastPage
          ? `http://localhost:3000/api/tasks?page=${currentPage + 1}`
          : null,
      label: 'Вперед',
      active: false,
    },
  ];
}

const senderUser = {
  id: 1,
  fullName: 'Иванов Иван Иванович',
  email: 'ivanov.ii@example.ru',
  position: 'Frontend-разработчик',
  structsFullName: 'ДИТ / Управление разработки / Frontend',
};

const approverUser = {
  id: 2,
  fullName: 'Петров Петр Петрович',
  email: 'petrov.pp@example.ru',
  position: 'Руководитель группы разработки',
  structsFullName: 'ДИТ / Управление разработки',
};

const tasksMock: Task[] = [
  {
    id: 10452,
    subject: 'Добавление пользователей в топики Kafka',
    created_at: '2026-06-04T10:15:00.000Z',
    status: 'on_approval',
    message: 'Ожидает согласования владельцем системы',
    contains_vip: true,
    omni_number: 'SD-245901',
    sender: senderUser,
    approved_by: null,
    summary: [
      {
        label: 'Топики',
        value: ['payments.events', 'client.profile.updated'],
      },
      {
        label: 'Пользователи',
        value: ['admin', 'service-user'],
      },
      {
        label: 'Уровень доступа',
        value: 'read',
      },
    ],
  },
  {
    id: 10451,
    subject: 'Доступ к каталогам Yandex Cloud',
    created_at: '2026-06-03T14:40:00.000Z',
    status: 'approved',
    message: null,
    contains_vip: false,
    omni_number: 'SD-245880',
    sender: {
      id: 3,
      fullName: 'Сидоров Алексей Павлович',
      email: 'sidorov.ap@example.ru',
      position: 'DevOps-инженер',
      structsFullName: 'ДИТ / DevOps',
    },
    approved_by: approverUser,
    summary: [
      {
        label: 'Среда',
        value: 'PROD',
      },
      {
        label: 'Каталог',
        value: 'analytics-prod',
      },
      {
        label: 'Роль',
        value: 'viewer',
      },
    ],
  },
  {
    id: 10450,
    subject: 'Организация рабочего места ДБО. Новый сотрудник',
    created_at: '2026-06-02T09:05:00.000Z',
    status: 'completed',
    message: null,
    contains_vip: false,
    omni_number: 'SD-245812',
    sender: {
      id: 4,
      fullName: 'Кузнецова Мария Сергеевна',
      email: 'kuznetsova.ms@example.ru',
      position: 'Менеджер',
      structsFullName: 'Бизнес-блок / ДБО',
    },
    approved_by: approverUser,
    summary: [
      {
        label: 'Сотрудник',
        value: 'Орлов Дмитрий Андреевич',
      },
      {
        label: 'Хост',
        value: 'dbo-host-01',
      },
      {
        label: 'Установка ПО',
        value: true,
      },
    ],
  },
  {
    id: 10449,
    subject: 'Доступ к системам авиаблока',
    created_at: '2026-06-01T16:20:00.000Z',
    status: 'rejected',
    message: 'Отклонено согласующим',
    contains_vip: false,
    omni_number: null,
    sender: {
      id: 5,
      fullName: 'Николаев Андрей Олегович',
      email: 'nikolaev.ao@example.ru',
      position: 'Аналитик',
      structsFullName: 'Авиаблок / Аналитика',
    },
    approved_by: approverUser,
    summary: [
      {
        label: 'Система',
        value: 'Aviation CRM',
      },
      {
        label: 'Роли',
        value: ['operator', 'viewer'],
      },
      {
        label: 'Причина',
        value: 'Нет подтверждения от владельца роли',
      },
    ],
  },
];

const getFilters: GetTasksFilter = {
  status: {
    CREATED: {
      value: 'created',
      label: 'Создано',
    },
    FAILED: {
      value: 'failed',
      label: 'FAILED',
    },
    COMPENSATED: {
      value: 'compensated',
      label: 'COMPENSATED',
    },
    CANCELLED: {
      value: 'cancelled',
      label: 'CANCELLED',
    },
    ON_APPROVAL: {
      value: 'on_approval',
      label: 'На согласовании',
    },
    APPROVED: {
      value: 'approved',
      label: 'Согласовано',
    },
    IN_PROGRESS: {
      value: 'in_progress',
      label: 'В процессе',
    },
    COMPLETED: {
      value: 'completed',
      label: 'Завершено',
    },
    REJECTED: {
      value: 'rejected',
      label: 'Отклонено',
    },
    WORKFLOW_ERROR: {
      value: 'workflow_error',
      label: 'Ошибка рабочего процесса',
    },
    WAITING: {
      value: 'waiting',
      label: 'WAITING',
    },
  },
  actionId: [
    {
      id: 1,
      name: 'Согласование выдачи доступа в GitLab',
    },
    {
      id: 15,
      name: 'Добавление пользователей в топики Kafka',
    },
    {
      id: 28,
      name: 'Организация рабочего места ДБО. Новый сотрудник',
    },
    {
      id: 49,
      name: 'Доступ к каталогам Yandex Cloud',
    },
    {
      id: 53,
      name: 'Согласование выдачи доступа к системам авиаблока',
    },
  ],
  templateId: [
    {
      value: 13,
      label: 'Доступ к существующему топику Kafka',
    },
    {
      value: 23,
      label: 'Организация рабочего места в ДБО',
    },
    {
      value: 29,
      label: 'Yandex Cloud',
    },
    {
      value: 36,
      label: 'Доступ к системам авиаблока (ДСП)',
    },
  ],
};