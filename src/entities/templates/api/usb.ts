import { apiInstance, MessageString } from '@/shared/api';
import { postUsbCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/usb';

export const postUsbCreate = (params: postUsbCreateParams): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/create`, params);
};
