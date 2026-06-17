import { useQuery } from '@tanstack/react-query';

import {
  aviaRolesMapper,
  getAviaDspRoles,
  getAviaDspUserRoles,
  GetAviaRoleParams,
  GetAviaUserRoleParams,
} from '@/entities/templates';
import { RolesEntity } from '@/shared/api';

export const useGetAviaDspRoles = () =>
  useQuery<GetAviaRoleParams, Error, RolesEntity[]>({
    queryKey: ['getAviaDspRoles'],
    queryFn: getAviaDspRoles,
    refetchOnWindowFocus: false,
    retry: 2,
    select: aviaRolesMapper,
  });

export const useGetAviaDspUserRoles = (email?: string) =>
  useQuery<GetAviaUserRoleParams, Error>({
    queryKey: ['getAviaDspUserRoles', email],
    queryFn: () => getAviaDspUserRoles(email),
    refetchOnWindowFocus: false,
    retry: 2,
    enabled: !!email,
  });
