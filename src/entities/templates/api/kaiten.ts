import { apiInstance, MessageString } from '@/shared/api';
import { GetKaitenSpaces, postKaitenTaskParams } from '@/entities/templates';

const BASE_URL = '/templates/kaiten';

export const getKaitenSpaces = (): Promise<GetKaitenSpaces> => {
  return apiInstance.get(`${BASE_URL}/spaces`);
};

export const postKaitenTask = (params: postKaitenTaskParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
