import { apiInstance, MessageString } from '@/shared/api';
import { PostHolstTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/holst';

export const postHolstTaskCreate = (params: PostHolstTaskCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
