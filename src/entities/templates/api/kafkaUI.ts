import { apiInstance, MessageString } from '@/shared/api';
import {
    GetKafkaUiGroups,
    GetKafkaUiTopics,
    PostKafkaUiCreateParams,
} from '@/entities/templates';

const BASE_URL = '/templates/kafka-ui';

export const getKafkaUiGroups = (): Promise<GetKafkaUiGroups> =>
    apiInstance.get(`${BASE_URL}/groups`);

export const getKafkaUiTopics = (): Promise<GetKafkaUiTopics> =>
    apiInstance.get(`${BASE_URL}/topics`);

export const postKafkaUiTaskCreate = (
    params: PostKafkaUiCreateParams
): Promise<MessageString> => apiInstance.post(`${BASE_URL}/task/create`, params);
