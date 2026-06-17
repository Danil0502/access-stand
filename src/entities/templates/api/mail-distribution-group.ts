
import { apiInstance, MessageString } from '@/shared/api';
import { PostMailDistributionGroupTaskCreateParams } from '@/entities/templates';


const BASE_URL = '/templates/mail-distribution-group';

export const postMailDistributionGroupTaskCreate = (
    params: PostMailDistributionGroupTaskCreateParams
): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};
