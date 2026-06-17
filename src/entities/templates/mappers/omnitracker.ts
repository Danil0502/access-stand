import { Select } from '@/shared/api';
import { GetOmnitrackerRolesOperu } from '@/entities/templates';

export const mapGetOperuRolesMapper = (data: GetOmnitrackerRolesOperu): Select[] =>
  data.data.map((roles) => ({
    value: roles.id,
    label: roles.name,
  }));
