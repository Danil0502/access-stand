import {
  GetVaultEnvironments,
  GetVaultNamespaces,
  GetVaultProjects,
  GetVaultRoles,
  GetVaultSections,
  postVaultCreateParams,
} from '@/entities/templates';
import { apiInstance, MessageString } from '@/shared/api';

const BASE_URL = '/templates/vault';

/**
 * Получение списка команд для vault
 * @returns Promise<GetVaultProjects> - массив с командами.
 */
export const getVaultProjects = (): Promise<GetVaultProjects> => {
  return apiInstance.get(`${BASE_URL}/projects`);
};

export const getVaultNamespaces = (): Promise<GetVaultNamespaces> => {
  return apiInstance.get(`${BASE_URL}/namespaces`);
};

export const getVaultSections = (): Promise<GetVaultSections> => {
  return apiInstance.get(`${BASE_URL}/sections`);
};

export const getVaultRoles = (): Promise<GetVaultRoles> => {
  return apiInstance.get(`${BASE_URL}/roles`);
};

export const getVaultEnvironments = (): Promise<GetVaultEnvironments> => {
  return apiInstance.get(`${BASE_URL}/environments`);
};

export const postVaultTaskGrant = (params: postVaultCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/grant`, params);
};
