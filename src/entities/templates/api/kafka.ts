import { apiInstance, MessageString } from '@/shared/api';
import { GetKafkaBlocks, GetKafkaTopics, KafkaAccessPayload, PostKafkaTopicsCreate } from '@/entities/templates/models';

const BASE_URL = '/templates/kafka';

export const getKafkaTopics = (): Promise<GetKafkaTopics> => {
  return apiInstance.get(`${BASE_URL}/topics`);
};

export const getKafkaBlocks = (): Promise<GetKafkaBlocks> => {
  return apiInstance.get(`${BASE_URL}/blocks`);
};

export const postKafkaCreateTopicTask = (
    params: PostKafkaTopicsCreate
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/task/topic/create`, params);
};

export const postKafkaTaskCreate = (params: KafkaAccessPayload): Promise<MessageString> => {
  return apiInstance.post('/internal/tasks/kafka/add', params);
};