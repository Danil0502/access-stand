import { apiInstance, MessageString } from '@/shared/api';
import {
  GetYandexCloudBlock,
  GetYandexCloudEnv,
  GetYandexCloudFolders,
  GetYandexCloudRoles,
  postYandexCloudCreateAccountParams,
  postYandexCloudCreateFolderParams,
  postYandexCloudCreateServiceAccountParams,
} from '@/entities/templates';

const BASE_URL = '/templates/yc';

export const getYandexCloudFolders = (): Promise<GetYandexCloudFolders> => {
  return apiInstance.get(`${BASE_URL}/folders`);
};

export const getYandexCloudRoles = (): Promise<GetYandexCloudRoles> => {
  return apiInstance.get(`${BASE_URL}/roles`);
};

export const postYandexCloudCreateAccount = (
  params: postYandexCloudCreateAccountParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const getYandexCloudBlock = (): Promise<GetYandexCloudBlock> => {
  return apiInstance.get(`${BASE_URL}-folders/blocks`);
};

export const getYandexCloudEnv = (): Promise<GetYandexCloudEnv> => {
  return apiInstance.get(`${BASE_URL}-folders/envs`);
};

export const postYandexCloudCreateFolder = (
  params: postYandexCloudCreateFolderParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}-folders/task/create`, params);
};

export const postYandexCloudCreateServiceAccount = (
  params: postYandexCloudCreateServiceAccountParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/service-account/task/create`, params);
};
