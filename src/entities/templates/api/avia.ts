import { apiInstance, MessageString } from '@/shared/api';
import {
  GetAviaRoleParams,
  GetAviaUserRoleParams,
  PostAviaDspCreateParams,
  PostAviaDspRemoveParams,
} from '@/entities/templates';

const BASE_URL = '/templates/avia';

export const getAviaDspRoles = (): Promise<GetAviaRoleParams> => {
  return apiInstance.get(`${BASE_URL}/roles`);
};

export const postAviaDspCreate = (params: PostAviaDspCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const getAviaDspUserRoles = (email?: string): Promise<GetAviaUserRoleParams> => {
  return apiInstance.get(`${BASE_URL}/users/${email}/roles`);
};

export const postAviaDspRemove = (params: PostAviaDspRemoveParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
