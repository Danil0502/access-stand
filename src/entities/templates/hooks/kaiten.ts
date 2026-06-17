import { useQuery } from '@tanstack/react-query';
import { GetKaitenSpaces, getKaitenSpaces } from '@/entities/templates';
import { Select } from '@/shared/api';
import { mapKaitenSpaces } from '@/entities/templates';

export const useGetKaitenSpaces = () =>
  useQuery<GetKaitenSpaces, Error, Select[]>({
    queryKey: ['getKaitenSpaces'],
    queryFn: getKaitenSpaces,
    refetchOnWindowFocus: false,
    enabled: true,
    retry: 2,
    select: mapKaitenSpaces,
  });
