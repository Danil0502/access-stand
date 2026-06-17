import { apiInstance, MessageString } from '@/shared/api';
import { postAccessMailerCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/remote-mail-access';

export const postAccessMailerCreate = (
  params: postAccessMailerCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
