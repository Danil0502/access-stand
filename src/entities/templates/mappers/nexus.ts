import { GetNexusRepository } from '@/entities/templates';
import { Select } from '@/shared/api';

export const mapGetNexusRepository = (data: GetNexusRepository): Select[] => {
  return data.types.map((type) => ({
    label: type.name,
    value: type.id,
  }));
};
