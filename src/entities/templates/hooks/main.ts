import { useQuery } from '@tanstack/react-query';
import { GetTemplatesList, getTemplatesList } from '@/entities/templates';

export const useGetTemplates = () => {
  return useQuery<GetTemplatesList, Error>({
    queryKey: ['getTemplatesList'],
    queryFn: getTemplatesList,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
