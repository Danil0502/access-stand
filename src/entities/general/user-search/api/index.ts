import { apiInstance } from '@/shared/api/base';
import { GetUsers, GetApprovers, GetSearchUsersParams } from '../model/types';

export const getUsersSearchMain = (params?: GetSearchUsersParams): Promise<GetUsers[]> => {
  return apiInstance.get(`search/user`, { params });
};

export const getUsersSearchApprovers = (params?: GetSearchUsersParams): Promise<GetApprovers[]> => {
  return apiInstance.get(`/okud/approvers/search`, { params });
};
