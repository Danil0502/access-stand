import { postConfluenceCreateParams } from '@/entities/templates';
import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api';

const BASE_URL = '/templates/confluence';

export const postConfluenceCreate = (
  params: postConfluenceCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
