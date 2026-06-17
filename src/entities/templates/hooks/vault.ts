import { useQuery } from '@tanstack/react-query';
import {
  getVaultProjects,
  getVaultNamespaces,
  getVaultSections,
  getVaultRoles,
  getVaultEnvironments,
  GetVaultProjects,
  GetVaultNamespaces,
  GetVaultSections,
  GetVaultRoles,
  GetVaultEnvironments,
  mapGetVaultProjects,
  mapGetVaultSections,
  mapGetVaultNamespaces,
  mapGetVaultRoles,
  mapGetVaultEnvironments,
} from '@/entities/templates';
import { RolesEntity, Select } from '@/shared/api';

export const useGetVaultProjects = () =>
  useQuery<GetVaultProjects, Error, Select[]>({
    queryKey: ['getVaultProjects'],
    queryFn: getVaultProjects,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetVaultProjects,
  });

export const useGetVaultNamespaces = () =>
  useQuery<GetVaultNamespaces, Error, Select[]>({
    queryKey: ['getVaultNamespaces'],
    queryFn: getVaultNamespaces,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetVaultNamespaces,
  });

export const useGetVaultSections = () =>
  useQuery<GetVaultSections, Error, RolesEntity[]>({
    queryKey: ['getVaultSections'],
    queryFn: getVaultSections,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetVaultSections,
  });

export const useGetVaultRoles = () =>
  useQuery<GetVaultRoles, Error, Select[]>({
    queryKey: ['getVaultRoles'],
    queryFn: getVaultRoles,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetVaultRoles,
  });

export const useGetVaultEnvironments = () =>
  useQuery<GetVaultEnvironments, Error, Select[]>({
    queryKey: ['getVaultEnvironments'],
    queryFn: getVaultEnvironments,
    refetchOnWindowFocus: false,
    retry: 2,
    select: mapGetVaultEnvironments,
  });
