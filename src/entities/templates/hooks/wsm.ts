// features/templates/wsm/hooks-select.ts
import { useQuery } from '@tanstack/react-query';
import { Select } from '@/shared/api';
import {
  getWsmRoles,
  getWsmMapping,
  GetWsmRoles,
  GetWsmMapping,
  mapWsmRolesToSelect,
  mapWsmRegionalCentersToSelect,
} from '@/entities/templates';

export const useGetWsmRolesSelect = () =>
  useQuery<GetWsmRoles, Error, Select[]>({
    queryKey: ['getWsmRoles'],
    queryFn: getWsmRoles,
    retry: 2,
    refetchOnWindowFocus: false,
    select: mapWsmRolesToSelect,
  });

export const useGetWsmRegionalCenters = () =>
  useQuery<GetWsmMapping[], Error>({
    queryKey: ['getWsmMapping'],
    queryFn: getWsmMapping,
    retry: 2,
    refetchOnWindowFocus: false,
  });

export const useGetWsmRegionalCentersSelect = () =>
  useQuery<GetWsmMapping[], Error, Select[]>({
    queryKey: ['getWsmMapping', 'select'],
    queryFn: getWsmMapping,
    retry: 2,
    refetchOnWindowFocus: false,
    select: mapWsmRegionalCentersToSelect,
  });
