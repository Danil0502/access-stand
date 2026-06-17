import { apiInstance, MessageString } from '@/shared/api';
import { PostMailIncreaseLimitTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/mail-increase-limits';

export const postMailIncreaseLimitTaskCreate = (
    params: PostMailIncreaseLimitTaskCreateParams
): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};
