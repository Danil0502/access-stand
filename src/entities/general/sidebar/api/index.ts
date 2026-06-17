import { GetSidebar } from '@/entities/general/sidebar/model/types';
import { apiInstance } from '@/shared/api/base';

export const getSidebar = (): Promise<GetSidebar> => {
  return apiInstance.get('common/sidebar');
};
