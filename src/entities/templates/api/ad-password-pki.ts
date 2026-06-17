import { apiInstance } from '@/shared/api';
import type {
    PostAdPasswordPkiResetParams,
    PostAdPasswordPkiResetResult,
    PostAdPasswordPkiCheckStatusParams,
    PostAdPasswordPkiCheckStatusResult,
} from '@/entities/templates';

const BASE_URL = '/api/v2/services/ad-password-pki';

export const postAdPasswordPkiReset = (params: PostAdPasswordPkiResetParams) =>
    apiInstance.post<PostAdPasswordPkiResetResult>(`${BASE_URL}/reset`, params);

export const postAdPasswordPkiCheckStatus = (params: PostAdPasswordPkiCheckStatusParams) =>
    apiInstance.post<PostAdPasswordPkiCheckStatusResult>(`${BASE_URL}/check-status`, params);
