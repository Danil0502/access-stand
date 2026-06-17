import { ISelect } from '@/shared/api';
import { KafkaTopic } from '@/entities/templates';

export const mapGetKafkaTopics = (data: KafkaTopic[]): ISelect[] => {
  return data.map((topic) => ({
    label: topic.name,
    value: topic.name,
  }));
};
