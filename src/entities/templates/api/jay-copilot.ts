import { MessageString } from '@/shared/api';
import { apiInstance } from '@/shared/api/base';
import { GetJayCopilotGroupCheck, postJayCopilotCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/jaycopilot';

export const postJayCopilotCreate = (
  params: postJayCopilotCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const getJayCopilotGroupCheck = (email: string): Promise<GetJayCopilotGroupCheck> => {
  return apiInstance.get(`${BASE_URL}/group-check/${email}`);
};
