export type KafkaAddUserTopicsAccessLevel = 'read' | 'full';

export type KafkaAddUsersToTopicsUser = {
  name: string;
  ip: string | null;
  idempotence: boolean;
  accessLevel: KafkaAddUserTopicsAccessLevel;
  createAccount: boolean;
};

export type postKafkaAddUsersToTopicsCreateParams = {
  sender_email: string | null;
  topics: string[];
  kafka_users: KafkaAddUsersToTopicsUser[];
};