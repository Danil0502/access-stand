import { UnifiedUser } from '@/entities/general';

export interface GetTasks {
  data: GetTasksData[];
  links?: GetTaskLinks[];
}

export interface GetTaskLinks {
  url: string | null;
  label: string;
  active: boolean;
}

export interface GetTasksData {
  id: number;
  omni_number?: number | null;
  subject: string;
  status: string;
  created_at: string;
  sender: {
    fullName: string;
    position: string;
    email: string;
    structsFullName: string;
  };
  summary: GetTaskSummaryItem[];
  message?: string | null;
  approved_by?: {
    fullName: string;
    position: string;
    email: string;
    structsFullName: string;
  } | null;
  approver_message?: string | null;
  contains_vip: boolean;
  next_retry?: number | null;
}

export interface GetTaskSummaryItem {
  label: string;
  value: GetTaskSummaryValue[] | string[] | string;
}

export interface GetTaskSummaryValue {
  label?: string;
  value: string | GetTaskSummaryValue[];
}

export type GetTasksFilterParams = {
  status?: string | null;
  templateId?: string | number;
  dateFrom?: string;
  dateTo?: string;
  sender?: string;
  user?: string;
  sort_order?: string;
  page?: number;
};

export type GetTasksFilterParamsFilter = {
  status?: string | null;
  templateId?: string | number;
  dateFrom?: string;
  dateTo?: string;
  sender?: UnifiedUser;
  user?: UnifiedUser;
  sort_order?: string;
  page?: number;
};

export interface GetTasksFilter {
  status: Record<string, { label: string; value: string }>;
  actionId: GetTasksFilterAction[];
  templateId: GetTasksFiltersTemplateId[];
}

export interface GetTasksFilterAction {
  id: number;
  name: string;
}

export interface GetTasksFiltersTemplateId {
  label: string;
  value: number;
}

export type GetTaskByIdParams = {
  taskId: number;
};

export interface GetTaskApprovers {
  photo?: string;
  id: number;
  autoCard: number;
  pid?: number;
  fullName: string;
  email: string;
  prStructTreeFullName: string;
  managerEmail: string;
  position?: string;
}

export interface GetTaskDetailsById {
  id: number;
  status: string;
  created_at: string;
  sender?: {
    fullName: string;
    position: string;
    email: string;
    structsFullName: string;
  };
  subject: string;
  details: TaskDetailItem[];
  subtasks: SubtaskDetailsParams[];
}

export interface SubtaskDetailsParams {
  id: number;
  status: string;
  created_at: string;
  updated_at: string;
  message?: string;
  subject: string;
  details: TaskDetailItem[];
}

export type TaskDetailItem =
  | StringDetailItem
  | BooleanDetailItem
  | ArrayDetailItem
  | RoleDetailItem
  | UserDetailItem
  | KafkaUserDetailItem
  | KafkaTopicsDetailItem
  | LinkDetailItem
  | DatetimeDetailItem;

export interface DetailItemBase {
  key: string | number;
  label: string;
  value: any;
  type:
    | 'string'
    | 'array'
    | 'roles'
    | 'users'
    | 'boolean'
    | 'kafka_topics'
    | 'kafka_users'
    | 'link'
    | 'datetime'; // Возможные значения: "string", "array", "roles", "users", "boolean"
}

// Детали с типом "string"
export interface StringDetailItem extends DetailItemBase {
  type: 'string';
  value: string;
}

// Детали с типом "boolean"
export interface BooleanDetailItem extends DetailItemBase {
  type: 'boolean';
  value: boolean;
}

// Детали с типом "link"
export interface LinkDetailItem extends DetailItemBase {
  type: 'link';
  value: string;
}

export interface DatetimeDetailItem extends DetailItemBase {
  type: 'datetime';
  value: string;
}

export interface KafkaUserDetailItem extends DetailItemBase {
  type: 'kafka_users';
  value: {
    ip?: string;
    name: string;
    accessLevel: string;
    createAccount: string;
  }[];
}

export interface KafkaTopicsDetailItem extends DetailItemBase {
  type: 'kafka_topics';
  value: {
    block: string;
    fullTopicName: string;
    users?: {
      name: string;
      accessLevel: string;
      createAccount: number;
    }[];
    comment?: string;
    messageSize?: string;
    messagesPerDay?: string;
    partitionCount?: string;
    retentionPeriod?: string;
    projectDescription?: string;
  }[];
}

// Детали с типом "array"
export interface ArrayDetailItem extends DetailItemBase {
  type: 'array';
  value: DetailItemBase[]; // Массив вложенных элементов
}

export interface RoleDetailItem extends DetailItemBase {
  type: 'roles';
  value: {
    id: number;
    name: string;
    tech_name: string;
    href?: string;
    approvers: number[];
    additional: TaskDetailItem[]; // Массив структурированных объектов
  }[];
}

// Пользователи
export interface UserDetailItem extends DetailItemBase {
  type: 'users';
  value: {
    fullName: string;
    photo?: string;
    position: string;
    email: string;
    workType: string;
    firmName: string;
    prStructTreeFullName: string;
    structsFullName: string;
    managerEmail: string;
    login: string;
    isVip: boolean;
  }[];
}

export interface TaskDetailsProps {
  task: {
    subject: string;
    details: TaskDetailItem[];
    subtasks: SubtaskDetailsParams[];
  };
}

export interface RenderDetailByTypeProps {
  detail: TaskDetailItem;
}

export type PostTaskRejectParams = {
  task_id: number;
  message?: string;
};

export type PostTaskChangeStatusParams = {
  task_id: number;
};

export type TaskStatus =
  | 'created'
  | 'failed'
  | 'compensated'
  | 'cancelled'
  | 'on_approval'
  | 'approved'
  | 'in_progress'
  | 'completed'
  | 'rejected'
  | 'workflow_error'
  | 'waiting';

export type TaskUser = {
  id: number;
  fullName: string;
  email: string;
  position: string;
  structsFullName: string;
};

export type TaskSummaryItem = {
  label: string;
  value: string | number | boolean | string[] | null;
};

export type Task = {
  id: number;
  subject: string;
  created_at: string;
  status: TaskStatus;
  message?: string | null;
  contains_vip?: boolean;
  omni_number?: string | null;
  sender: TaskUser;
  approved_by?: TaskUser | null;
  summary: TaskSummaryItem[];
};

export type TasksPaginationLink = {
  url: string | null;
  label: string;
  active: boolean;
};

export type GetTasksAllResponse = {
  data: Task[];
  links: TasksPaginationLink[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
};

export type GetTasksAllParams = {
  page?: number;
  status?: string;
  templateId?: number;
  actionId?: number;
  sender?: string;
  user?: string;
  dateFrom?: string;
  dateTo?: string;
  sort_order?: 'asc' | 'desc';
};
