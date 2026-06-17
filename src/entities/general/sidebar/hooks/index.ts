import { useQuery } from '@tanstack/react-query';
import { getSidebar, GetSidebar } from '@/entities/general';

export const useGetSidebar = () => {
  return useQuery<GetSidebar, Error>({
    queryKey: ['getSidebar'],
    queryFn: getSidebar,
    refetchOnWindowFocus: false,
    enabled: true,
    retry: 2,
  });
};
