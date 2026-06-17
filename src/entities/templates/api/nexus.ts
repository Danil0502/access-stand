import { apiInstance, MessageString } from '@/shared/api';
import { GetNexusRepository, postNexusTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/nexus';

export const getNexusRepository = (): Promise<GetNexusRepository> => {
  return apiInstance.get(`${BASE_URL}/repository-types`);
};

export const postNexusTaskCreate = (params: postNexusTaskCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
