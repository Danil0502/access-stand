import {
  GetTaskDetailsById,
  GetTaskByIdParams,
  GetTasks,
  GetTasksFilter,
  GetTasksFilterParams,
  GetTaskApprovers,
  PostTaskRejectParams,
  PostTaskChangeStatusParams,
} from '@/entities/tasks/model/types';
import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api/base';

export const getTasksAll = (params?: GetTasksFilterParams): Promise<GetTasks> => {
  return apiInstance.get('/tasks/all', { params });
};

export const getTasksUsers = (params?: GetTasksFilterParams): Promise<GetTasks> => {
  return apiInstance.get('/tasks', { params });
};

export const getTasksFilter = (): Promise<GetTasksFilter> => {
  return apiInstance.get(`/tasks/filters`);
};

export const getTaskDetailsById = ({ taskId }: GetTaskByIdParams): Promise<GetTaskDetailsById> => {
  return apiInstance.get(`/tasks/${taskId}/details`);
};

export const getTaskApprovers = ({ taskId }: GetTaskByIdParams): Promise<GetTaskApprovers[]> => {
  return apiInstance.get(`/tasks/${taskId}/approvers`);
};

export const getTasksToApprovers = (params?: GetTasksFilterParams): Promise<GetTasks> => {
  return apiInstance.get('/tasks/approve', { params });
};

export const postTaskApprove = ({
  task_id,
}: PostTaskChangeStatusParams): Promise<MessageString> => {
  return apiInstance.post(`tasks/${task_id}/approve`, undefined);
};

export const postTaskReject = (params: PostTaskRejectParams): Promise<MessageString> => {
  return apiInstance.post(`tasks/${params.task_id}/reject`, {
    message: params.message,
  });
};
