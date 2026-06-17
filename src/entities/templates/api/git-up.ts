import { apiInstance, MessageString } from '@/shared/api';
import { GitUpTaskCreateParams } from '@/entities/templates';

const BASE_URL = '/api/v2/user/templates/git-up';

export const postGitUpTaskCreate = (params: GitUpTaskCreateParams): Promise<MessageString> =>
    apiInstance.post(`${BASE_URL}/task/create`, params);