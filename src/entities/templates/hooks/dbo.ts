import { useQuery } from '@tanstack/react-query';
import {
  getDboActions,
  GetDboActions,
  getDboHosts,
  GetDboHosts,
  GetDboRoles,
  getDboRoles,
  mapDboActions,
  mapDboRoles,
} from '@/entities/templates';
import { Select } from '@/shared/api';

export const useGetDboActions = () => {
  return useQuery<GetDboActions, Error, Select[]>({
    queryKey: ['getDboActions'],
    queryFn: getDboActions,
    retry: 2,
    refetchOnWindowFocus: false,
    select: mapDboActions,
  });
};

export const useGetDboRoles = () => {
  return useQuery<GetDboRoles, Error, Select[]>({
    queryKey: ['getDboRoles'],
    queryFn: getDboRoles,
    retry: 2,
    refetchOnWindowFocus: false,
    select: mapDboRoles,
  });
};

export const useGetDboHosts = (query: string) => {
  return useQuery<GetDboHosts, Error>({
    queryKey: ['getDboHostsMock', query],
    queryFn: () => getDboHosts(query),
    enabled: !!query,
    retry: 2,
    refetchOnWindowFocus: false,
  });
};
