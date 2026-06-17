import { apiInstance, MessageString } from '@/shared/api';
import { postOpentextSyncCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/opentext-sync';

export const postOpentextSyncCreate = (
  params: postOpentextSyncCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
