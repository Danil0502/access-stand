import { GetKaitenSpaces } from '@/entities/templates';
import { Select } from '@/shared/api';

export const mapKaitenSpaces = (data: GetKaitenSpaces): Select[] => {
  return data.data.map((space) => ({
    label: space.name,
    value: space.id,
  }));
};
