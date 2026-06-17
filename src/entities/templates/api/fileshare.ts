import { apiInstance, MessageString } from '@/shared/api';
import { postFileshareCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/fileshare';

export const postFileshareCreate = (params: postFileshareCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
