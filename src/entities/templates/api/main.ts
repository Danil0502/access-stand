import { apiInstance } from '@/shared/api';
import { GetTemplatesList } from '@/entities/templates';

export const getTemplatesList = (): Promise<GetTemplatesList> => {
  return apiInstance.get('common/templates');
};
