import { TemplateSelectedUsers } from '@/entities/general';

export type postJayCopilotCreateParams = {
  users: TemplateSelectedUsers[];
};

export interface GetJayCopilotGroupCheck {
  isInGroup: boolean;
}
