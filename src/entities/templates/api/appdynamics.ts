import { postAppdynamicsCreateParams } from '@/entities/templates';
import { apiInstance, MessageString } from '@/shared/api';

const BASE_URL = '/templates/app-dynamics';

export const postAppdynamicsCreate = (
  params: postAppdynamicsCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
