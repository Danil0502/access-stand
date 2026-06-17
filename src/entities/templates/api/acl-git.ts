import { apiInstance, MessageString } from '@/shared/api';
import {
    PostAclNewProjectParams,
    PostAclAddInProjectParams,
    AclServiceCheckResponse,
} from '@/entities/templates';

const BASE_V2 = '/templates/acl/task';
const BASE_V1_INTERNAL = '/v1/internal';

export const postAclNewProject = (params: PostAclNewProjectParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_V2}/new-project`, params);

export const postAclAddInProject = (params: PostAclAddInProjectParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_V2}/add-in-project`, params);

// опционально — просто проверка доступности сервиса
export const postAclServiceCheck = (): Promise<AclServiceCheckResponse> =>
    apiInstance.post(`${BASE_V1_INTERNAL}/services/acl/check`, {});
