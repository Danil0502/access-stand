import { apiInstance, MessageString } from '@/shared/api';
import { PostApolarTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/apolar';

export const postApolarTaskCreate = (params: PostApolarTaskCreateParams): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};
