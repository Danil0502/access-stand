import { TemplateSelectedUsers } from '@/entities/general';

export type KafkaUiGroupName = string;
export type KafkaUiTopicName = string;

export type PostKafkaUiCreateParams = {
    comment?: string | null;
    users: TemplateSelectedUsers[];
    groups_to_add: KafkaUiGroupName[];
    groups_to_create?: {
        name: KafkaUiGroupName;
        topics: KafkaUiTopicName[];
    }[] | null;
};

export type GetKafkaUiGroups = { groups: KafkaUiGroupName[] };
export type GetKafkaUiTopics = { topics: KafkaUiTopicName[] };
