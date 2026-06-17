import { Select } from '@/shared/api';
import { GetDboActions, GetDboRoles } from '@/entities/templates';

export const mapDboActions = (data: GetDboActions): Select[] =>
  data.actions.map((templates) => ({
    label: templates.action_name,
    value: templates.id,
  }));

export const mapDboRoles = (data: GetDboRoles): Select[] =>
  data.roles.map((templates) => ({
    label: templates.role_name,
    value: templates.id,
  }));
