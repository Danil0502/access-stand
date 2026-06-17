import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  GetTaskByIdParams,
  GetTaskDetailsById,
  GetTasks,
  GetTasksFilterParams,
  PostTaskChangeStatusParams,
  PostTaskRejectParams,
  GetTasksFilter,
  GetTaskApprovers,
  getTaskDetailsById,
  getTasksToApprovers,
  getTasksUsers,
  postTaskApprove,
  postTaskReject,
  getTasksFilter,
  getTaskApprovers,
  getTasksAll,
} from '@/entities/tasks';
import { useMockStore } from '@/shared/lib';
import { getTasksMock } from '@/__mocks__/tasks/get-filters';
import { MessageString, ISelect } from '@/shared/api';
import {
  mapGetTasksFilterActions,
  mapGetTasksFilterStatus,
  mapGetTasksFilterTemplates,
} from '@/entities/tasks';
import { getFiltersMock } from '@/__mocks__/tasks/get-filters';

export const useGetTasksUsers = (params?: GetTasksFilterParams) => {
  const useMock = useMockStore((state) => state.useMock);
  return useQuery<GetTasks, Error>({
    queryKey: ['getTasksUsers', params ? JSON.stringify(params) : ''],
    queryFn: useMock ? () => getTasksMock() : () => getTasksUsers(params),
    refetchOnWindowFocus: false,
    retry: 2,
  });
};

export const useGetTasksAll = (params?: GetTasksFilterParams) => {
  const useMock = useMockStore((state) => state.useMock);
  return useQuery<GetTasks, Error>({
    queryKey: ['getTasksAll', params ? JSON.stringify(params) : ''],
    queryFn: useMock ? () => getTasksMock() : () => getTasksAll(params),
    refetchOnWindowFocus: false,
    retry: 2,
  });
};

export const useGetTaskApprovers = ({ taskId }: GetTaskByIdParams) => {
  return useQuery<GetTaskApprovers[], Error>({
    queryKey: ['getTaskApprovers', taskId],
    queryFn: () => getTaskApprovers({ taskId }),
    refetchOnWindowFocus: false,
    retry: 2,
    enabled: false,
  });
};

export const useGetTaskDetailsById = ({ taskId }: GetTaskByIdParams) => {
  return useQuery<GetTaskDetailsById, Error>({
    queryKey: ['getTaskDetailsById', taskId],
    queryFn: () => getTaskDetailsById({ taskId }),
    refetchOnWindowFocus: false,
    retry: 2,
    enabled: false,
    refetchInterval: 5000,
  });
};

// export const useGetTasksToApprovers = (params?: GetTasksFilterParams) => {
//   const useMock = useMockStore((state) => state.useMock);
//   return useQuery<GetTasks, Error>({
//     queryKey: ['getTasksToApprovers', params ? JSON.stringify(params) : ''],
//     queryFn: useMock ? () => getTasksMock() : () => getTasksToApprovers(params),
//     refetchOnWindowFocus: false,
//     retry: 2,
//   });
// };

export const usePostTaskApprove = () => {
  const queryClient = useQueryClient();
  return useMutation<MessageString, Error, PostTaskChangeStatusParams>({
    mutationFn: postTaskApprove,
    onSuccess: () => {
      const params: GetTasksFilterParams = { status: 'pending' };
      queryClient.invalidateQueries({ queryKey: ['getTasksToApprovers', params] });
    },
  });
};

export const usePostTaskReject = () => {
  const queryClient = useQueryClient();
  return useMutation<MessageString, Error, PostTaskRejectParams>({
    mutationFn: postTaskReject,
    onSuccess: () => {
      const params: GetTasksFilterParams = { status: 'pending' };
      queryClient.invalidateQueries({ queryKey: ['getTasksToApprovers', params] });
    },
  });
};

export const useGetTasksFilter = () => {
  const useMock = useMockStore((state) => state.useMock);
  return useQuery<
    GetTasksFilter,
    Error,
    {
      actions: ISelect[];
      templates: ISelect[];
      statuses: ISelect[];
    }
  >({
    queryKey: ['getTasksFilter'],
    queryFn: useMock ? () => getFiltersMock() : () => getTasksFilter(),
    refetchOnWindowFocus: false,
    retry: 2,
    select: (data) => ({
      actions: mapGetTasksFilterActions(data.actionId),
      templates: mapGetTasksFilterTemplates(data.templateId),
      statuses: mapGetTasksFilterStatus(data.status),
    }),
  });
};
