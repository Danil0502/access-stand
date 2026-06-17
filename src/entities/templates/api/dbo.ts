import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api/base';
import {
  GetDboHosts,
  GetDboActions,
  GetDboRoles,
  postDboTaskCreateParams,
} from '@/entities/templates';

const BASE_URL = '/templates/dbo';

export const getDboActions = (): Promise<GetDboActions> => {
  return apiInstance.get(`${BASE_URL}/actions`);
};

export const getDboRoles = (): Promise<GetDboRoles> => {
  return apiInstance.get(`${BASE_URL}/roles`);
};

export const getDboHosts = (params: string): Promise<GetDboHosts> => {
  return apiInstance.get(`${BASE_URL}/hosts/${params}`);
};

export const postDboTaskCreate = (params: postDboTaskCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
