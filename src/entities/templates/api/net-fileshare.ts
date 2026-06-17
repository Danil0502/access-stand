import { apiInstance, MessageString } from '@/shared/api';
import { GetNetFileshareRoles, PostNetFileshareTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/net-fileshare';

export const getNetFileshareRoles = (): Promise<GetNetFileshareRoles> => {
    return apiInstance.get(`${BASE_URL}/roles`);
};

export const postNetFileshareTaskCreate = (
    params: PostNetFileshareTaskCreateParams
): Promise<MessageString> => {
    return apiInstance.post(`${BASE_URL}/task/create`, params);
};
