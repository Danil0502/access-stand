import { RolesEntity } from '@/shared/api';
import { GetAviaRoleParams } from '@/entities/templates';

export const aviaRolesMapper = (data: GetAviaRoleParams): RolesEntity[] =>
  data.data.map((role) => ({
    id: role.id,
    title: role.name,
    subtitle: role.additional_info?.description,
  }));
