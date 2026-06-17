import { apiInstance, MessageString } from '@/shared/api';
import { BackOfficeRole, BackOfficeTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/api/v2/user/templates/backoffice';

export const backOfficeApi = {
    getRoles: (): Promise<BackOfficeRole[]> =>
        apiInstance.get<BackOfficeRole[]>(`${BASE_URL}/roles`),

    createTask: (payload: BackOfficeTaskCreateParams): Promise<MessageString> =>
        apiInstance.post<MessageString>(`${BASE_URL}/task/create`, payload),
};

export const postBackOfficeTaskCreate = (payload: BackOfficeTaskCreateParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_URL}/task/create`, payload);
