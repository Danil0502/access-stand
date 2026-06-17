import { apiInstance, MessageString } from '@/shared/api';
import type { GetBossRolesResponse, PostBossTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/boss';

export const bossApi = {
    getRoles: (): Promise<GetBossRolesResponse> => apiInstance.get(`${BASE_URL}/roles`),

    postTaskCreate: (params: PostBossTaskCreateParams): Promise<MessageString> => {
        return apiInstance.post(`${BASE_URL}/task/create`, params);
    },
};
