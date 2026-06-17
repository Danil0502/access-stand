import { TemplateSelectedUsers } from '@/entities/general';

export type postAccessMailerCreateParams = {
  users: TemplateSelectedUsers[];
  date_to: string | null;
  justification: string;
};
