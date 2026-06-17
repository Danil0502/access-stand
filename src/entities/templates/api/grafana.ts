import { apiInstance } from '@/shared/api';
import { MessageString } from '@/shared/api';
import { postGrafanaCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/grafana';

export const postGrafanaCreate = (params: postGrafanaCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
