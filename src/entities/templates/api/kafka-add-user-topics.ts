import { apiInstance, MessageString } from '@/shared/api';
import { postKafkaAddUsersToTopicsCreateParams } from '@/entities/templates';

const BASE_URL = '/templates/kafka/task/add-users-to-topics';

export const postKafkaAddUsersToTopicsCreate = (
  params: postKafkaAddUsersToTopicsCreateParams
): Promise<MessageString> => {
  return apiInstance.post(`${BASE_URL}/create`, params);
};