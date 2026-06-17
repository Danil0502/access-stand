import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api';
import { postConsultantCreateParams } from '@/entities/templates/models/consultant';

const BASE_URL = '/templates/consultant';

export const postConsultantCreate = (
  params: postConsultantCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
