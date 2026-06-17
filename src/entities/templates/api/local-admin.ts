import { apiInstance, MessageString } from '@/shared/api';
import { PostLocalAdminTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/local-admin';

export const postLocalAdminTaskCreate = (
    params: PostLocalAdminTaskCreateParams
): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};

export const findLocalAdminHost = (hostname: string): Promise<string> => {
    return apiInstance.post<string>(
        `${BASE_URL}/hosts/${encodeURIComponent(hostname)}`,
        {}
    );
};