import { TemplateSelectedUsers } from '@/entities/general';

export type postOpentextSyncCreateParams = {
  users: TemplateSelectedUsers[];
  prod?: boolean;
  test?: boolean;
};
