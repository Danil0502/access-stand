import { apiInstance, MessageString } from '@/shared/api';
import {
  GetWsmRoles,
  GetWsmMapping,
  GetWsmUser,
  PostWsmTaskCreateParams,
} from '@/entities/templates';

const BASE_URL = '/templates/wsm';

export const getWsmRoles = (): Promise<GetWsmRoles> => {
  return apiInstance.get(`${BASE_URL}/roles`);
};

export const getWsmMapping = (): Promise<GetWsmMapping[]> => {
  return apiInstance.get(`${BASE_URL}/mapping`);
};

export const getWsmUser = (login: string): Promise<GetWsmUser> => {
  return apiInstance.get(`${BASE_URL}/users/${login}`);
};

export const postWsmTaskCreate = (params: PostWsmTaskCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
