import { apiInstance, MessageString } from '@/shared/api';
import { PostCorporatePortalTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/old-corporate-portal';

export const postCorporatePortalTaskCreate = (params: PostCorporatePortalTaskCreateParams): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};
