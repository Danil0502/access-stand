import { useQuery } from '@tanstack/react-query';
import {
  getNexusRepository,
  GetNexusRepository,
  mapGetNexusRepository,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetNexusRepository = () =>
  useQuery<GetNexusRepository, Error, Select[]>({
    queryKey: ['getNexusRepository'],
    queryFn: getNexusRepository,
    refetchOnWindowFocus: false,
    enabled: true,
    retry: 2,
    select: mapGetNexusRepository,
  });
