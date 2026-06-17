export interface GetKafkaTopic {
  name: string;
}

export interface GetKafkaBlock {
  id: number;
  name: string;
  tech_name: string;
}

export type PostKafkaTopicsCreate = {
  topics: KafkaTopics[];
};

export interface KafkaTopics {
  block: string;
  logicalLabel?: string;
  fullTopicName: string;
  projectDescription?: string;
  partitionCount: number;
  retentionPeriod: number;
  messagesPerDay: number;
  messageSize: number;
  comment?: string;
  users: KafkaUsers[];
}

export interface KafkaUsers {
  name: string;
  ip?: string;
  accessLevel: KafkaAccessLevel;
  createAccount: boolean;
  idempotence: boolean;
}

export interface KafkaAccessPayload {
  tech_info: {
    topics: string[];
    kafka_users: {
      name: string;
      ip: string;
      accessLevel: 'read' | 'full';
      createAccount: boolean;
    }[];
  };
}

export type KafkaAccessLevel = 'read' | 'full';
export type GetKafkaBlocks = GetKafkaBlock[];
export type GetKafkaTopics = GetKafkaTopic[];