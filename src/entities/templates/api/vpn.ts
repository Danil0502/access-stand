import { apiInstance, MessageString } from '@/shared/api';
import {
    PostVpnAccessParams,
    PostVpnProlongationParams,
    PostVpnCloseParams,
} from '@/entities/templates';

const BASE_URL = '/templates/vpn/task';

export const postVpnAccess = (params: PostVpnAccessParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_URL}/new-access`, params);

export const postVpnProlongation = (params: PostVpnProlongationParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_URL}/prolongation`, params);

export const postVpnClose = (params: PostVpnCloseParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_URL}/close`, params);
